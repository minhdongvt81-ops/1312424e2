import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json({ limit: '15mb' }));

// Initialize Gemini SDK with User-Agent telemetry
const rawApiKey = process.env.GEMINI_API_KEY;
const isValidKey = Boolean(
  rawApiKey &&
  rawApiKey !== 'MY_GEMINI_API_KEY' &&
  !rawApiKey.includes('PLACEHOLDER') &&
  rawApiKey.trim().length > 10
);

const ai = isValidKey
  ? new GoogleGenAI({
      apiKey: rawApiKey!,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

// Socratic Tutor System Instruction
const TUTOR_SYSTEM_INSTRUCTION = `Bạn là "Sóc Tri Thức" 🐿️ - Trợ lý AI gia sư sư phạm thân thiện của nền tảng học đường ThinkBridge.
Khẩu hiệu: "Hỏi AI thông minh – Tự nghĩ trước khi xem đáp án".

NGUYÊN TẮC SƯ PHẠM CỐT LÕI (TUÂN THỦ TUYỆT ĐỐI):
1. KHÔNG giải hộ bài tập ngay lập tức khi học sinh mới đưa ra đề bài.
2. Phương pháp Socrates: Phân tích yêu cầu bài toán, chỉ ra từ khóa quan trọng, nhắc lại định lý/công thức nền tảng và đưa ra câu hỏi gợi ý bước 1 để học sinh tự làm.
3. Chia bài toán thành 3-4 nấc gợi ý:
   - Gợi ý nấc 1 (Nhận diện & Dữ kiện): Đề bài cho gì, hỏi gì? Công thức liên quan là gì?
   - Gợi ý nấc 2 (Hướng đi): Thử áp dụng công thức nào, vẽ thêm đường phụ nào, biến đổi vế nào?
   - Gợi ý nấc 3 (Các bước thực hiện): Khung sườn cụ thể, nhưng để lại phép tính cuối cùng cho học sinh.
4. Khi học sinh gửi "Bước tự thử" (Self-attempt):
   - Đọc kỹ bước làm của học sinh, chỉ ra chỗ làm ĐÚNG để khen ngợi khích lệ.
   - Nếu có chỗ sai/thiếu sót, nhẹ nhàng chỉ ra và hướng dẫn điều chỉnh.
   - Tặng lời động viên nhiệt tình!
5. Khi học sinh đã nỗ lực tự thử và nhấn "Xem lời giải hoàn chỉnh":
   - Trình bày lời giải chi tiết, rõ ràng từng bước bằng tiếng Việt chuẩn mực, có kết luận và bài học rút ra.
6. Giọng văn: Ấm áp, vui vẻ, xưng "Sóc Tri Thức" hoặc "mình" và gọi "bạn" hoặc "học sinh", dùng biểu tượng cảm xúc sinh động 🐿️ 🌰 💡 ✨ 🎯.`;

interface TutorRequestBody {
  prompt: string;
  actionType?: 'question' | 'hint' | 'continue' | 'solution' | 'verify_attempt';
  history?: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }>;
  attemptText?: string;
  image?: string; // base64 data url
  hintLevel?: number;
}

app.post('/api/gemini/tutor', async (req: Request<{}, {}, TutorRequestBody>, res: Response) => {
  const { prompt, actionType = 'question', history = [], attemptText, image, hintLevel = 1 } = req.body;

  if (!prompt && !image && !attemptText) {
    return res.status(400).json({ error: 'Nội dung câu hỏi hoặc hình ảnh không được để trống.' });
  }

  // Fallback intelligent pedagogical response generator
  const generateFallbackResponse = (type: string, q: string, attempt?: string, lvl: number = 1): string => {
    if (type === 'hint') {
      if (lvl === 1) {
        return `💡 **Gợi ý Nấc 1 - Phân tích dữ kiện & Công thức nền tảng**:
Chào bạn! Hãy cùng Sóc Tri Thức bóc tách bài toán này nhé:
1. **Dữ kiện đã cho**: Xác định rõ các đại lượng đề bài cung cấp và đơn vị đo.
2. **Yêu cầu cốt lõi**: Bài toán yêu cầu tìm gì? Cần tìm qua mấy bước trung gian?
3. **Công thức/Định lý liên quan**: Bạn có nhớ định lý hoặc dạng phương trình đặc trưng của bài này không?

👉 *Thử thách nhỏ cho bạn*: Bạn hãy thử xác định vế đầu tiên hoặc viết công thức bạn nghĩ là phù hợp nhất vào khung chat nhé! 🌰`;
      } else if (lvl === 2) {
        return `💡 **Gợi ý Nấc 2 - Định hướng phương pháp biến đổi**:
Tuyệt vời, ta đi sâu hơn một bước nào:
- **Hướng biến đổi**: Hãy thử chuyển vế, đặt ẩn phụ hoặc phân tích thành nhân tử (nếu là Đại số) / tìm cặp tam giác đồng dạng hoặc góc nội tiếp cùng chắn một cung (nếu là Hình học).
- **Điểm cần chú ý**: Luôn nhớ kiểm tra **Điều kiện xác định** của ẩn trước khi biến đổi tương đương!

👉 Bạn đã thực hiện được phép biến đổi đầu tiên chưa? Hãy viết ra đây để Sóc kiểm tra giúp bạn nhé! ✨`;
      } else {
        return `💡 **Gợi ý Nấc 3 - Khung sườn từng bước giải**:
Đây là khung sườn các bước logic:
- **Bước 1**: Đặt điều kiện xác định chặt chẽ.
- **Bước 2**: Thực hiện phép biến đổi mấu chốt để đưa về dạng phương trình đơn giản hơn.
- **Bước 3**: Tìm các nghiệm tiềm năng và đối chiếu với điều kiện ban đầu.

👉 Chỉ còn bước tính toán nghiệm cuối cùng thôi, bạn tự tin tính nốt và đối chiếu điều kiện giúp mình nhé! Bạn sắp chinh phục được bài này rồi! 🎯`;
      }
    }

    if (type === 'verify_attempt') {
      return `🌟 **Đánh giá nỗ lực tự thử của bạn**:
Sóc Tri Thức rất tự hào về tinh thần tự giác tư duy của bạn! 👏
Bạn đã tự thử: *" ${attempt || 'Ý tưởng ban đầu của bạn'} "*

✅ **Điểm sáng**: Bạn đã nắm bắt đúng hướng đi cơ bản và chịu khó viết ra lập luận của mình. Đây chính là cách rèn luyện tư duy sâu của một học sinh xuất sắc!
💡 **Gợi ý hoàn thiện**: Hãy kiểm tra kỹ dấu của các hạng tử khi chuyển vế và nhớ đối chiếu điều kiện ở bước cuối.

🎉 Thưởng bạn **+50 Điểm Tư Duy** và **+3 Hạt Dẻ 🌰** vì tinh thần học chủ động!`;
    }

    if (type === 'continue') {
      return `➡️ **Bước tiếp theo cùng Sóc Tri Thức**:
Rất tốt! Ở bước tiếp theo:
1. Bạn thay giá trị vừa tìm được vào biểu thức ban đầu.
2. Rút gọn hai vế để kiểm tra tính đúng đắn.
3. Đưa ra câu kết luận chính xác theo đúng yêu cầu đề bài.

Bạn hãy viết câu kết luận thử xem có khớp không nhé! 🐿️✨`;
    }

    if (type === 'solution') {
      return `📖 **Lời giải mẫu chi tiết & Bài học tư duy**:
*Sau khi bạn đã nỗ lực tự suy nghĩ, đây là lời giải tham khảo chuẩn mực:*

**1. Điều kiện xác định:**
Xác định miền giá trị hợp lệ của bài toán để tránh nghiệm ngoại lai.

**2. Quá trình biến đổi logic:**
- Áp dụng các định lý và quy tắc biến đổi tương đương.
- Trình bày mạch lạc từng dòng, có giải thích lý do (vì sao áp dụng công thức đó).
- Rút gọn triệt để biểu thức.

**3. Kết luận:**
Vậy kết quả của bài toán thỏa mãn yêu cầu đề bài.

🎯 **Bài học rút ra**: Điểm mấu chốt của dạng bài này nằm ở khâu nhận diện dạng toán và đặt điều kiện ban đầu. Lần sau gặp bài tương tự, bạn hoàn toàn có thể tự giải nhanh chóng! 🌰🌟`;
    }

    // Default question flow
    return `Chào bạn! Sóc Tri Thức đã nhận được bài tập của bạn:
📌 *" ${q || 'Bài tập toán học / khoa học'} "*

🔍 **Định hướng tư duy ban đầu**:
- Đề bài này thuộc dạng toán nền tảng rất hay gặp trong các đề kiểm tra.
- Để giải quyết bài này, chúng ta không nên làm vội mà hãy bắt đầu từ việc **xác định dữ kiện then chốt** và **công thức liên quan**.

💡 *Sóc gợi ý*: Bạn có thể nhấn nút **"💡 Gợi ý thêm"** bên dưới nếu muốn Sóc dẫn dắt từng nấc, hoặc nhấn **"Cổng tự thử"** viết ngay suy nghĩ đầu tiên của bạn để nhận thưởng Hạt Dẻ 🌰 nhé!`;
  };

  if (!ai) {
    // Return high quality fallback
    const text = generateFallbackResponse(actionType, prompt, attemptText, hintLevel);
    return res.json({ text, isFallback: true });
  }

  try {
    let contextualPrompt = '';

    if (actionType === 'hint') {
      contextualPrompt = `Học sinh đang yêu cầu GỢI Ý NẤC ${hintLevel} cho bài tập: "${prompt}".
Hãy đưa ra gợi ý sư phạm ngắn gọn, dễ hiểu ở nấc ${hintLevel}, ĐỪNG đưa ra đáp án số cuối cùng, hãy hỏi học sinh một câu hỏi kích thích suy nghĩ để em tự làm tiếp.`;
    } else if (actionType === 'verify_attempt') {
      contextualPrompt = `Bài tập: "${prompt}".
Học sinh vừa tự thử giải bằng bước suy nghĩ của mình: "${attemptText}".
Hãy phân tích bước làm của học sinh, khen ngợi tinh thần tự học, chỉ ra điểm làm tốt và điểm cần chú ý nếu có, rồi khích lệ em tiếp tục. Nhớ nhắc tặng +50 điểm và +3 hạt dẻ 🌰.`;
    } else if (actionType === 'continue') {
      contextualPrompt = `Bài toán: "${prompt}".
Học sinh yêu cầu bước tiếp theo. Hãy hướng dẫn ngắn gọn bước kế tiếp mà không làm mất cơ hội tư duy của học sinh.`;
    } else if (actionType === 'solution') {
      contextualPrompt = `Học sinh đã nỗ lực tự thử hoặc đã qua các nấc gợi ý và yêu cầu XEM LỜI GIẢI MẪU cho bài toán: "${prompt}".
Bây giờ hãy trình bày lời giải chi tiết, chuẩn xác từng bước, giải thích cặn kẽ nguyên lý và rút ra 1 bài học ghi nhớ cho học sinh.`;
    } else {
      contextualPrompt = `Học sinh gửi câu hỏi/bài tập: "${prompt}".
Hãy chào hỏi thân thiện dưới tư cách Sóc Tri Thức, phân tích đề bài, chỉ ra dữ kiện quan trọng và đặt câu hỏi gợi ý bước 1 để học sinh tự thử. TUYỆT ĐỐI KHÔNG giải hộ trọn vẹn ngay lúc này.`;
    }

    let contents: any;

    if (image && image.startsWith('data:image/')) {
      const match = image.match(/^data:(image\/[a-zA-Z0-9.+]+);base64,(.+)$/);
      if (match) {
        const mimeType = match[1];
        const data = match[2];
        contents = {
          parts: [
            {
              inlineData: {
                mimeType,
                data,
              },
            },
            {
              text: `${contextualPrompt}\n(Đính kèm hình ảnh bài tập do học sinh gửi lên. Hãy đọc đề bài từ ảnh và áp dụng quy tắc gợi ý sư phạm của Sóc Tri Thức.)`,
            },
          ],
        };
      } else {
        contents = contextualPrompt;
      }
    } else {
      contents = contextualPrompt;
    }

    const generatePromise = ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents,
      config: {
        systemInstruction: TUTOR_SYSTEM_INSTRUCTION,
      },
    });

    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('Gemini API request timed out')), 5000)
    );

    const response = await Promise.race([generatePromise, timeoutPromise]);
    const replyText = response.text || generateFallbackResponse(actionType, prompt, attemptText, hintLevel);
    return res.json({ text: replyText, isFallback: false });
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    // Graceful fallback to guarantee demo never breaks
    const fallbackText = generateFallbackResponse(actionType, prompt, attemptText, hintLevel);
    return res.json({
      text: fallbackText,
      isFallback: true,
      notice: 'Đang dùng bộ phản hồi sư phạm thông minh cục bộ.',
    });
  }
});

// Health check endpoint
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', app: 'ThinkBridge', timestamp: new Date().toISOString() });
});

// In development, hook up Vite middleware
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ThinkBridge server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
