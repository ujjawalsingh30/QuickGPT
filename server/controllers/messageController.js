import axios from "axios";
import Chat from "../models/Chat.js";
import User from "../models/User.js";
import imagekit from "../configs/imageKit.js";
import openai from "../configs/openai.js";

// Text-based AI Chat Message Controller
export const textMessageController = async (req, res) => {
  try {
    const userId = req.user._id;

    // Check credits
    if (req.user.credits < 1) {
        return res.json({success: false, message: "You don't have enough credits to use this feature"})
    }

    const { chatId, prompt } = req.body;

    if (!process.env.GROQ_API_KEY) {
      return res.json({
        success: false,
        message: "GROQ_API_KEY is not configured on the server",
      });
    }

    const chat = await Chat.findOne({ userId, _id: chatId });
    if (!chat) {
      return res.json({ success: false, message: "Chat not found" });
    }

    chat.messages.push({
      role: "user",
      content: prompt,
      timestamp: Date.now(),
      isImage: false,
    });

    const historyMessages = chat.messages
      .filter((m) => !m.isImage && m.content)
      .slice(-20)
      .map((m) => ({
        role: m.role,
        content: m.content,
      }));

    const { choices } = await openai.chat.completions.create({
      model: process.env.GROQ_MODEL || "openai/gpt-oss-120b",
      messages: [
        {
          role: "system",
          content:
            "You are QuickGPT, a helpful AI assistant. Format all responses using clean standard Markdown (headings, bullet lists, numbered lists, and fenced code blocks with language tags). Never output raw HTML tags such as <ul>, <li>, <p>, or <br>.",
        },
        ...historyMessages,
      ],
    });

    const reply = {
      role: choices[0].message.role || "assistant",
      content: choices[0].message.content,
      timestamp: Date.now(),
      isImage: false,
    };
    res.json({ success: true, reply });

    chat.messages.push(reply);
    await chat.save();
    await User.updateOne({ _id: userId }, { $inc: { credits: -1 } });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// Image Generation Message Controller
export const imageMessageController = async (req, res) => {
  try {
    const userId = req.user._id;

    // Check credits
    if (req.user.credits < 2) {
      return res.json({
        success: false,
        message: "You don't have enough credits to use this feature",
      });
    }
    const { prompt, chatId, isPublished } = req.body;
    // Find Chat
    const chat = await Chat.findOne({ userId, _id: chatId });

    // Push user message
    chat.messages.push({
      role: "user",
      content: prompt,
      timestamp: Date.now(),
      isImage: false,
    });

    // Encode the prompt
    const encodedPrompt = encodeURIComponent(prompt)

    // Construct ImageKit AI generation URL
    const generatedImageUrl = `${process.env.IMAGEKIT_URL_ENDPOINT}/ik-genimg-prompt-${encodedPrompt}/quickgpt${Date.now()}.png?tr=w-800,h-800`;

    // Poll ImageKit until the generated image is ready (avoid uploading "The asset is currently being prepared")
    let aiImageResponse = null;
    const maxAttempts = 12;
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      const resp = await axios.get(generatedImageUrl, {
        responseType: "arraybuffer",
        validateStatus: () => true,
      });
      const contentType = resp.headers["content-type"] || "";
      if (resp.status === 200 && contentType.startsWith("image/") && resp.data.byteLength > 1000) {
        aiImageResponse = resp;
        break;
      }
      await new Promise((resolve) => setTimeout(resolve, 2500));
    }

    if (!aiImageResponse) {
      return res.json({
        success: false,
        message: "Image generation is taking longer than expected. Please try again.",
      });
    }

    const contentType = aiImageResponse.headers["content-type"] || "image/jpeg";
    const ext = contentType.includes("png") ? "png" : contentType.includes("webp") ? "webp" : "jpg";

    // Convert to Base64
    const data64Image = `data:${contentType};base64,${Buffer.from(aiImageResponse.data).toString("base64")}`;

    // Upload to ImageKit Media Library
    const uploadResponse = await imagekit.upload({
        file: data64Image,
        fileName: `${Date.now()}.${ext}`,
        folder: "quickgpt"
    })

    const reply = {
      role: 'assistant',
      content: uploadResponse.url,
      timestamp: Date.now(),
      isImage: true,
      isPublished
    };
    res.json({ success: true, reply });

    chat.messages.push(reply)
    await chat.save()

    // Deduct Credit
    await User.updateOne({ _id: userId }, { $inc: { credits: -2 } });

  } catch (error) {
    res.json({success: false, message: error.message})
  }
};
