import { UserProfile, Conversation, StudentAnalytics, RewardItem } from '../types';

export const CURRENT_STUDENT_DEFAULT: UserProfile = {
  id: 'student-1',
  name: 'Nguyễn Hải Đăng',
  role: 'student',
  avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=DangStudent&backgroundColor=b6e3f4',
  grade: 'Lớp 10A1',
  points: 1250,
  chestnuts: 18,
  rank: 'Vàng',
};

export const CURRENT_TEACHER_DEFAULT: UserProfile = {
  id: 'teacher-1',
  name: 'Cô Hoàng Mai',
  role: 'teacher',
  avatar: 'https://api.dicebear.com/7.x/micah/svg?seed=MaiTeacher&backgroundColor=ffdfba',
  grade: 'GV Toán & Chủ nhiệm 10A1',
  points: 4800,
  chestnuts: 120,
  rank: 'Bạch kim',
};

export const SAMPLE_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv-1',
    title: 'Giải hệ phương trình đối xứng loại 1',
    subject: 'Toán',
    lastUpdated: '10 phút trước',
    attemptCount: 2,
    hintCount: 2,
    solutionUnlocked: false,
    messages: [
      {
        id: 'm1',
        sender: 'user',
        content: 'Chào Sóc, em gặp khó khăn với hệ phương trình: x + y = 5 và x² + y² = 13. Làm sao để giải bài này ạ?',
        timestamp: '19:30',
        actionType: 'question',
      },
      {
        id: 'm2',
        sender: 'assistant',
        content: `Chào Hải Đăng! 🐿️ Sóc Tri Thức đã nhận được bài tập của bạn!

🔍 **Phân tích bài toán**:
Hệ phương trình của bạn là:
1) $x + y = 5$
2) $x^2 + y^2 = 13$

💡 **Gợi ý Nấc 1 - Liên hệ hằng đẳng thức đáng nhớ**:
Bạn có nhận thấy vế trái của phương trình (2) $x^2 + y^2$ có thể biểu diễn qua tổng $(x + y)$ và tích $(xy)$ không?
Hãy nhớ lại hằng đẳng thức: $(x + y)^2 = x^2 + 2xy + y^2$.

👉 *Thử thách nhỏ*: Bạn thử tính xem tích $xy$ bằng bao nhiêu từ gợi ý trên nhé! Nhấn **Cổng tự thử** để gửi đáp án bước này và nhận hạt dẻ 🌰 nhé!`,
        timestamp: '19:31',
        actionType: 'hint',
        hintLevel: 1,
      },
      {
        id: 'm3',
        sender: 'user',
        content: 'Em tính ra: x² + y² = (x + y)² - 2xy => 13 = 25 - 2xy => 2xy = 12 => xy = 6 ạ!',
        timestamp: '19:34',
        actionType: 'verify_attempt',
      },
      {
        id: 'm4',
        sender: 'assistant',
        content: `🎉 **Chính xác tuyệt đối, Hải Đăng ơi!** 👏
Bạn đã tự mình tìm ra:
- Tổng $S = x + y = 5$
- Tích $P = xy = 6$

🌟 Thưởng bạn **+50 Điểm Tư Duy** và **+3 Hạt Dẻ 🌰** vì bước làm tự lực xuất sắc!

💡 **Gợi ý bước tiếp theo**: Theo định lý Vi-ét đảo, nếu biết tổng $S$ và tích $P$, thì $x$ và $y$ chính là nghiệm của phương trình bậc hai nào? Bạn hãy giải nốt phương trình đó để tìm ra cặp $(x; y)$ nhé! 🎯`,
        timestamp: '19:35',
        actionType: 'hint',
        hintLevel: 2,
      },
    ],
  },
  {
    id: 'conv-2',
    title: 'Định luật bảo toàn cơ năng con lắc đơn',
    subject: 'Vật lý',
    lastUpdated: 'Hôm qua',
    attemptCount: 1,
    hintCount: 1,
    solutionUnlocked: true,
    messages: [
      {
        id: 'm2-1',
        sender: 'user',
        content: 'Một con lắc đơn có chiều dài l = 1m, kéo lệch góc α₀ = 60° rồi thả nhẹ. Tính vận tốc khi vật qua vị trí cân bằng?',
        timestamp: 'Hôm qua 15:20',
        actionType: 'question',
      },
      {
        id: 'm2-2',
        sender: 'assistant',
        content: `Chào bạn! 🐿️ Đây là bài toán kinh điển về **Định luật bảo toàn cơ năng** trong trường trọng lực.

💡 **Gợi ý Nấc 1**:
- Chọn mốc thế năng trọng trường tại vị trí cân bằng ($O$).
- Tại vị trí biên góc $\\alpha_0$: Vật đứng yên nên động năng bằng mấy? Thế năng cực đại được tính bằng công thức $mgl(1 - \\cos \\alpha_0)$.
- Tại vị trí cân bằng: Toàn bộ thế năng chuyển hóa thành động năng $\\frac{1}{2}mv^2$.

👉 Bạn hãy viết phương trình cân bằng năng lượng để suy ra công thức của vận tốc $v$ nhé! 🌰`,
        timestamp: 'Hôm qua 15:21',
        actionType: 'hint',
        hintLevel: 1,
      },
    ],
  },
  {
    id: 'conv-3',
    title: 'Cân bằng phản ứng oxi hóa - khử phức tạp',
    subject: 'Hóa học',
    lastUpdated: '2 ngày trước',
    attemptCount: 3,
    hintCount: 3,
    solutionUnlocked: true,
    messages: [
      {
        id: 'm3-1',
        sender: 'user',
        content: 'Cân bằng phản ứng: Cu + HNO3 (loãng) -> Cu(NO3)2 + NO + H2O theo phương pháp thăng bằng electron giúp em với.',
        timestamp: '2 ngày trước',
        actionType: 'question',
      },
    ],
  },
];

export const SAMPLE_STUDENTS_ANALYTICS: StudentAnalytics[] = [
  {
    id: 'stu-1',
    name: 'Nguyễn Văn An',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=AnNguyen&backgroundColor=ffd5dc',
    class: '10A1',
    riskLevel: 'Cao',
    totalQuestions: 24,
    hintsRequested: 4,
    fullAnswersRequested: 20,
    attemptRate: 25.0,
    correctRate: 52.0,
    lastActive: '2026-11-05 18:45',
    date: '2026-11-05',
    teacherNote: 'Thường xuyên bấm nút "Xem lời giải" ngay lập tức, bỏ qua các nấc gợi ý. Cần hẹn trao đổi trực tiếp vào giờ sinh hoạt lớp thứ Sáu.',
    interventionStatus: 'Hẹn trao đổi',
    behaviorLogs: [
      { id: 'b1', time: '18:45', action: 'Bỏ qua gợi ý', type: 'warning', detail: 'Bấm yêu cầu xem lời giải bài Hình học không qua nấc gợi ý nào.' },
      { id: 'b2', time: '18:12', action: 'Bỏ qua gợi ý', type: 'warning', detail: 'Yêu cầu lời giải bài Phương trình bậc hai sau 10 giây hỏi bài.' },
      { id: 'b3', time: 'Hôm qua', action: 'Bỏ qua cổng tự thử', type: 'warning', detail: 'Viết nội dung đối phó trong cổng tự thử để mở lời giải.' },
    ],
  },
  {
    id: 'stu-2',
    name: 'Trần Thị Thu Hà',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=HaTran&backgroundColor=fef3c7',
    class: '10A1',
    riskLevel: 'Cần theo dõi',
    totalQuestions: 18,
    hintsRequested: 10,
    fullAnswersRequested: 8,
    attemptRate: 58.5,
    correctRate: 68.0,
    lastActive: '2026-11-05 16:20',
    date: '2026-11-05',
    teacherNote: 'Có tiến bộ khi làm bài Hóa, nhưng môn Toán vẫn còn ỷ lại vào đáp án nhanh.',
    interventionStatus: 'Đã nhắc nhở',
    behaviorLogs: [
      { id: 'b4', time: '16:20', action: 'Tự thử thành công', type: 'positive', detail: 'Hoàn thành bước biến đổi đại số sau khi xem gợi ý nấc 2 (+3 hạt dẻ).' },
      { id: 'b5', time: '14:05', action: 'Xin lời giải sớm', type: 'warning', detail: 'Mở lời giải bài tập Vật lý sau 1 gợi ý sơ lược.' },
    ],
  },
  {
    id: 'stu-3',
    name: 'Nguyễn Hải Đăng',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=DangStudent&backgroundColor=b6e3f4',
    class: '10A1',
    riskLevel: 'Thấp',
    totalQuestions: 32,
    hintsRequested: 28,
    fullAnswersRequested: 4,
    attemptRate: 87.5,
    correctRate: 89.0,
    lastActive: '2026-11-05 19:35',
    date: '2026-11-05',
    teacherNote: 'Tinh thần tự học rất tốt! Luôn tận dụng gợi ý nấc 1 và 2 để tự tìm ra phương pháp giải.',
    interventionStatus: 'Đã cải thiện',
    behaviorLogs: [
      { id: 'b6', time: '19:35', action: 'Tự giải thành công', type: 'positive', detail: 'Tìm ra tổng và tích của hệ phương trình đối xứng (+3 hạt dẻ).' },
      { id: 'b7', time: '17:10', action: 'Xem gợi ý nấc 1', type: 'positive', detail: 'Áp dụng công thức cơ năng con lắc đơn độc lập.' },
      { id: 'b8', time: 'Hôm qua', action: 'Nhận thưởng hạt dẻ', type: 'positive', detail: 'Đạt mốc 15 bước tự giải bài tập trong tuần.' },
    ],
  },
  {
    id: 'stu-4',
    name: 'Lê Hoàng Nam',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=NamLe&backgroundColor=ffd5dc',
    class: '10A1',
    riskLevel: 'Cao',
    totalQuestions: 29,
    hintsRequested: 5,
    fullAnswersRequested: 24,
    attemptRate: 20.7,
    correctRate: 46.0,
    lastActive: '2026-11-04 21:10',
    date: '2026-11-04',
    teacherNote: 'Có dấu hiệu chụp ảnh toàn bộ bài tập về nhà gửi AI giải sẵn để chép. Đã gửi tin nhắn nhắc nhở phụ huynh.',
    interventionStatus: 'Đã nhắc nhở',
    behaviorLogs: [
      { id: 'b9', time: '21:10', action: 'Gửi ảnh bài tập liên tiếp', type: 'warning', detail: 'Tải 4 ảnh bài tập lên trong 5 phút và bấm xin giải toàn bộ.' },
      { id: 'b10', time: '20:50', action: 'Không tương tác gợi ý', type: 'warning', detail: 'AI đưa ra 3 gợi ý nhưng học sinh bấm thẳng vào xem đáp án.' },
    ],
  },
  {
    id: 'stu-5',
    name: 'Trần Gia Bảo',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=BaoTran&backgroundColor=dcfce7',
    class: '10A1',
    riskLevel: 'Thấp',
    totalQuestions: 40,
    hintsRequested: 38,
    fullAnswersRequested: 2,
    attemptRate: 95.0,
    correctRate: 94.5,
    lastActive: '2026-11-05 20:15',
    date: '2026-11-05',
    teacherNote: 'Học sinh gương mẫu của lớp. Điểm số tư duy cao nhất bảng xếp hạng.',
    interventionStatus: 'Đã cải thiện',
    behaviorLogs: [
      { id: 'b11', time: '20:15', action: 'Tự thử hoàn hảo', type: 'positive', detail: 'Tự lập luận bài toán tổ hợp khó chỉ sau 1 câu hỏi định hướng.' },
    ],
  },
  {
    id: 'stu-6',
    name: 'Vũ Minh Trang',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=TrangVu&backgroundColor=fef3c7',
    class: '10A1',
    riskLevel: 'Cần theo dõi',
    totalQuestions: 15,
    hintsRequested: 8,
    fullAnswersRequested: 7,
    attemptRate: 53.3,
    correctRate: 64.0,
    lastActive: '2026-11-03 14:00',
    date: '2026-11-03',
    teacherNote: 'Chưa tự tin vào bước làm của mình, thường sợ sai nên hay xem trước đáp án.',
    interventionStatus: 'Chưa can thiệp',
    behaviorLogs: [
      { id: 'b12', time: '14:00', action: 'Hủy cổng tự thử', type: 'neutral', detail: 'Học sinh mở cổng tự thử nhưng sau đó bấm hủy.' },
    ],
  },
  {
    id: 'stu-7',
    name: 'Bùi Tuấn Kiệt',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=KietBui&backgroundColor=ffd5dc',
    class: '10A1',
    riskLevel: 'Cao',
    totalQuestions: 21,
    hintsRequested: 3,
    fullAnswersRequested: 18,
    attemptRate: 19.0,
    correctRate: 48.0,
    lastActive: '2026-11-02 22:30',
    date: '2026-11-02',
    teacherNote: 'Thường thức khuya làm bài tập và dùng AI để giải nhanh nộp bài.',
    interventionStatus: 'Hẹn trao đổi',
    behaviorLogs: [
      { id: 'b13', time: '22:30', action: 'Xem giải đêm muộn', type: 'warning', detail: 'Xem liên tiếp 5 lời giải hoàn chỉnh sau 22h.' },
    ],
  },
  {
    id: 'stu-8',
    name: 'Lê Thảo Linh',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=LinhLe&backgroundColor=dcfce7',
    class: '10A1',
    riskLevel: 'Thấp',
    totalQuestions: 35,
    hintsRequested: 32,
    fullAnswersRequested: 3,
    attemptRate: 91.4,
    correctRate: 91.0,
    lastActive: '2026-11-01 19:10',
    date: '2026-11-01',
    teacherNote: 'Thích học bằng phương pháp gợi ý từng bước, ghi chép nhật ký tư duy đều đặn.',
    interventionStatus: 'Đã cải thiện',
    behaviorLogs: [
      { id: 'b14', time: '19:10', action: 'Tự thử đạt chuẩn', type: 'positive', detail: 'Tự viết sơ đồ tư duy phân tích đề bài Văn học.' },
    ],
  },
];

export const SAMPLE_REWARDS: RewardItem[] = [
  {
    id: 'rew-1',
    title: 'Voucher Trà Sữa / Nước Ép Căng-tin',
    description: 'Được đổi 01 ly nước mát lạnh tại căng-tin trường vào giờ ra chơi hoặc tan trường.',
    cost: 25,
    category: 'Căng-tin',
    icon: '🥤',
    stock: 15,
    popular: true,
  },
  {
    id: 'rew-2',
    title: 'Bộ Sticker Sóc Siêu Tư Duy Độc Quyền',
    description: 'Set 12 sticker hologram Sóc Tri Thức với các câu slogan học tập cực ngầu dán laptop/tập.',
    cost: 15,
    category: 'Dụng cụ',
    icon: '🐿️',
    stock: 40,
    popular: true,
  },
  {
    id: 'rew-3',
    title: 'Phiếu Miễn Nộp 01 Bài Tập Về Nhà',
    description: 'Đặc quyền giáo viên cho phép miễn nộp 01 bài tập về nhà môn Toán/Lý khi điểm tư duy đạt chuẩn.',
    cost: 40,
    category: 'Đặc quyền',
    icon: '📝',
    stock: 8,
    popular: true,
  },
  {
    id: 'rew-4',
    title: 'Hộp Bút Highlight Pastel 6 Màu',
    description: 'Bút dạ quang màu dịu mắt chất lượng cao, giúp đánh dấu từ khóa và ghi chú sơ đồ tư duy.',
    cost: 20,
    category: 'Dụng cụ',
    icon: '🖍️',
    stock: 25,
  },
  {
    id: 'rew-5',
    title: 'Huy Hiệu "Sứ Giả Tự Học" Trên Bảng Tin',
    description: 'Gắn huy hiệu vinh danh học sinh nỗ lực tư duy trên bảng tin lớp 10A1 suốt 1 tháng.',
    cost: 10,
    category: 'Huy hiệu',
    icon: '👑',
    stock: 50,
  },
  {
    id: 'rew-6',
    title: 'Ưu Tiên Chọn Bài Hát Phát Giờ Ra Chơi',
    description: 'Được quyền đăng ký 01 bài hát yêu thích phát trên hệ thống phát thanh trường thứ Hai tới.',
    cost: 30,
    category: 'Đặc quyền',
    icon: '📻',
    stock: 5,
  },
];

export const SAMPLE_EXERCISE_PRESETS = [
  {
    id: 'p1',
    subject: 'Toán học 10',
    title: 'Phương trình bậc hai có tham số m',
    content: 'Tìm tất cả các giá trị của tham số m để phương trình: x² - 2(m + 1)x + m² + 2m = 0 có hai nghiệm phân biệt x₁, x₂ thỏa mãn x₁² + x₂² = 10.',
    hintLevel1: 'Hãy áp dụng hệ thức Vi-ét để biểu diễn x₁ + x₂ và x₁x₂ theo m. Sau đó phân tích x₁² + x₂² = (x₁ + x₂)² - 2x₁x₂.',
  },
  {
    id: 'p2',
    subject: 'Hình học 10',
    title: 'Tích vô hướng và góc giữa 2 vectơ',
    content: 'Cho tam giác ABC đều cạnh a. Gọi M là trung điểm của cạnh BC. Tính tích vô hướng của hai vectơ: vec(AM) . vec(AC).',
    hintLevel1: 'Vẽ hình và xác định độ dài đường cao AM của tam giác đều theo a. Góc giữa vectơ AM và vectơ AC là bao nhiêu độ?',
  },
  {
    id: 'p3',
    subject: 'Vật lý 10',
    title: 'Chuyển động thẳng biến đổi đều',
    content: 'Một đoàn tàu đang chạy với vận tốc 72 km/h thì hãm phanh chuyển động chậm dần đều, sau 20 giây thì dừng hẳn. Tính gia tốc và quãng đường tàu đi được từ lúc hãm phanh?',
    hintLevel1: 'Đổi vận tốc 72 km/h sang m/s (chia cho 3.6). Khi tàu dừng hẳn thì vận tốc v bằng 0. Áp dụng công thức v = v₀ + at.',
  },
  {
    id: 'p4',
    subject: 'Hóa học 10',
    title: 'Cấu hình electron và vị trí bảng tuần hoàn',
    content: 'Nguyên tử của nguyên tố X có tổng số hạt proton, nơtron, electron là 40, trong đó số hạt mang điện nhiều hơn số hạt không mang điện là 12. Xác định nguyên tố X và viết cấu hình e.',
    hintLevel1: 'Lập hệ phương trình: (2Z + N = 40) và (2Z - N = 12). Cộng hai phương trình lại để tìm Z, từ đó suy ra số electron.',
  },
];
