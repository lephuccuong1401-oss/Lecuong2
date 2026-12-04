import type { Question, TopicId, TopicMeta } from '../types/game';

export const PLAYER_EMBLEM_IMAGE =
  '/src/assets/images/player_tactician_emblem_1796354385494.jpg';

export const TOPICS: Record<TopicId, TopicMeta> = {
  logic: {
    id: 'logic',
    title: 'Tư duy Logic & Dãy số',
    shortTitle: 'Logic & Dãy số',
    subtitle: 'Quy luật số học, suy luận mệnh đề và tư duy chia để trị.',
    bossName: 'Astrolabe Vô Cực',
    bossTitle: 'Thủ vệ Quy luật & Mệnh đề',
    bossImage: '/src/assets/images/boss_logic_oracle_1796354384311.jpg',
    accentHex: '#F59E0B',
  },
  graph: {
    id: 'graph',
    title: 'Lý thuyết Đồ thị & Cây khung',
    shortTitle: 'Đồ thị & MST',
    subtitle: 'Thuật toán Prim, Kruskal, Dijkstra và duyệt đồ thị BFS.',
    bossName: 'Vệ Thần Tinh Thể',
    bossTitle: 'Chúa tể Mạng Đỉnh & Cạnh',
    bossImage: '/src/assets/images/boss_graph_sentinel_1796354384046.jpg',
    accentHex: '#38BDF8',
  },
  probability: {
    id: 'probability',
    title: 'Xác suất & Tổ hợp',
    shortTitle: 'Xác suất & Tổ hợp',
    subtitle: 'Đếm đường đi, định lý Bayes, bù trừ và nguyên lý chuồng bồ câu.',
    bossName: 'Nhân Sư Đa Diện',
    bossTitle: 'Người gác Đền Xác suất',
    bossImage: '/src/assets/images/boss_prob_sphinx_1796354384983.jpg',
    accentHex: '#10B981',
  },
  all: {
    id: 'all',
    title: 'Đấu trường Tổng hợp',
    shortTitle: 'Tổng hợp 3 chủ đề',
    subtitle: 'Thử thách liên hoàn 9 câu hỏi chọn lọc từ cả 3 lĩnh vực.',
    bossName: 'Hợp Thể Thuật Toán',
    bossTitle: 'Thủ lĩnh Liên Đấu trường',
    bossImage: '/src/assets/images/boss_graph_sentinel_1796354384046.jpg',
    accentHex: '#10B981',
  },
};

export const QUESTIONS: Question[] = [
  // ========================
  // 1. TƯ DUY LOGIC & DÃY SỐ
  // ========================
  {
    id: 'logic-1',
    topic: 'logic',
    difficulty: 'Dễ',
    inputMode: 'choice',
    prompt: 'Tìm số tiếp theo trong dãy số theo quy luật sau: 2, 6, 12, 20, 30, ?',
    options: ['38', '40', '42', '44'],
    correctIndex: 2,
    hint: 'Quan sát hiệu giữa hai số liên tiếp: 4, 6, 8, 10...',
    steps: [
      'Bước 1: Tính hiệu giữa các cặp số kề nhau: 6 - 2 = 4, 12 - 6 = 6, 20 - 12 = 8, 30 - 20 = 10.',
      'Bước 2: Các hiệu tạo thành cấp số cộng tăng dần thêm 2 mỗi bước, nên hiệu tiếp theo là 10 + 2 = 12.',
      'Kết luận: Số cần tìm là 30 + 12 = 42 (cũng chính là n × (n + 1) với n = 6).',
    ],
    xp: 25,
    damageToBoss: 25,
    damageToPlayer: 20,
    visual: {
      type: 'sequence',
      items: [2, 6, 12, 20, 30, '?'],
      label: 'Dãy số bậc hai',
    },
  },
  {
    id: 'logic-2',
    topic: 'logic',
    difficulty: 'Dễ',
    inputMode: 'number',
    prompt:
      'Trong một dãy số biến thể, mỗi số (từ số thứ 3 trở đi) bằng tổng hai số liền trước cộng thêm 1. Hãy nhập số còn thiếu: 1, 2, 4, 7, 12, ?',
    correctValue: 20,
    hint: 'Áp dụng đúng công thức a(n) = a(n-1) + a(n-2) + 1 cho hai số 7 và 12.',
    steps: [
      'Bước 1: Kiểm tra quy luật trên các số đầu: 1 + 2 + 1 = 4; 2 + 4 + 1 = 7; 4 + 7 + 1 = 12.',
      'Bước 2: Áp dụng cho vị trí tiếp theo với hai số liền trước là 7 và 12: 7 + 12 + 1 = 20.',
      'Kết luận: Giá trị cần nhập là 20.',
    ],
    xp: 30,
    damageToBoss: 25,
    damageToPlayer: 20,
    visual: {
      type: 'sequence',
      items: [1, 2, 4, 7, 12, '?'],
      label: 'Chuỗi truy hồi cộng 1',
    },
  },
  {
    id: 'logic-3',
    topic: 'logic',
    difficulty: 'Trung bình',
    inputMode: 'choice',
    prompt:
      'Trong phòng có 3 người A, B, C (mỗi người luôn nói thật hoặc luôn nói dối). A nói: "Cả B và C đều nói dối." B nói: "Chỉ có đúng 1 người trong 3 chúng tôi nói thật." Hỏi ai là người nói thật?',
    options: [
      'Chỉ A nói thật',
      'Chỉ B nói thật',
      'Chỉ C nói thật',
      'B và C cùng nói thật',
    ],
    correctIndex: 1,
    hint: 'Thử giả sử A nói thật trước xem có dẫn đến mâu thuẫn với phát biểu của B hay không.',
    steps: [
      'Bước 1: Nếu A nói thật thì cả B và C đều nói dối. Khi đó đúng là chỉ có 1 người nói thật (A), khiến câu nói của B trở thành ĐÚNG — mâu thuẫn vì B đang nói dối.',
      'Bước 2: Do đó A chắc chắn nói dối, suy ra ít nhất một trong hai người B hoặc C nói thật.',
      'Bước 3: Nếu B nói dối thì không thể có đúng 1 người nói thật (tức phải có 0, 2 hoặc 3 người thật). Nhưng A và B đều dối nên tối đa chỉ có C thật (1 người) — mâu thuẫn.',
      'Kết luận: B phải nói thật, suy ra chỉ có duy nhất B nói thật (A và C đều nói dối).',
    ],
    xp: 40,
    damageToBoss: 30,
    damageToPlayer: 25,
  },
  {
    id: 'logic-4',
    topic: 'logic',
    difficulty: 'Trung bình',
    inputMode: 'number',
    prompt:
      'Quan sát bảng quy luật 3 hàng bên dưới (số ở cột 3 được tạo từ hai số ở cột 1 và cột 2 theo cùng một phép toán). Nhập giá trị của dấu ?.',
    correctValue: 23,
    hint: 'Thử nhân đôi cột 1 rồi cộng với cột 2.',
    steps: [
      'Bước 1: Kiểm tra hàng 1: 2 × 4 + 3 = 11.',
      'Bước 2: Kiểm tra hàng 2: 2 × 6 + 5 = 17 (khớp quy luật c = 2a + b).',
      'Kết luận: Với hàng 3 ta có 2 × 7 + 9 = 23.',
    ],
    xp: 40,
    damageToBoss: 30,
    damageToPlayer: 25,
    visual: {
      type: 'matrix',
      rows: [
        [4, 3, 11],
        [6, 5, 17],
        [7, 9, '?'],
      ],
      label: 'Ma trận quy luật tuyến tính',
    },
  },
  {
    id: 'logic-5',
    topic: 'logic',
    difficulty: 'Khó',
    inputMode: 'choice',
    prompt:
      'Có 27 đồng xu giống hệt nhau, trong đó có đúng 1 đồng xu giả nặng hơn các đồng còn lại. Chỉ dùng một chiếc cân đĩa hai bên, cần ít nhất bao nhiêu lần cân để chắc chắn tìm ra đồng xu giả trong mọi trường hợp?',
    options: ['2 lần cân', '3 lần cân', '4 lần cân', '5 lần cân'],
    correctIndex: 1,
    hint: 'Mỗi lần cân đĩa có 3 kết quả (nghiêng trái, nghiêng phải, thăng bằng), vì vậy có thể chia tập xu làm 3 phần đều nhau.',
    steps: [
      'Bước 1: Lần cân thứ nhất, chia 27 xu thành 3 nhóm (9 - 9 - 9) và đặt 2 nhóm 9 lên cân. Nhóm nào nặng hơn chứa xu giả; nếu thăng bằng thì xu giả nằm ở nhóm 9 còn lại.',
      'Bước 2: Lần cân thứ hai, chia nhóm 9 xu chứa xu giả thành (3 - 3 - 3) để thu hẹp xuống còn 3 xu.',
      'Bước 3: Lần cân thứ ba, cân 1 vs 1 trong 3 xu đó để xác định chính xác đồng xu giả.',
      'Kết luận: Tối thiểu cần log₃(27) = 3 lần cân.',
    ],
    xp: 50,
    damageToBoss: 35,
    damageToPlayer: 30,
  },
  {
    id: 'logic-6',
    topic: 'logic',
    difficulty: 'Khó',
    inputMode: 'number',
    prompt:
      'Cho hàm đệ quy Tháp Hà Nội: f(1) = 1 và f(n) = 2 × f(n - 1) + 1 với mọi n ≥ 2. Hãy tính giá trị f(5).',
    correctValue: 31,
    unit: 'bước',
    hint: 'Tính tuần tự từ f(1) đến f(5), hoặc dùng công thức đóng 2ⁿ - 1.',
    steps: [
      'Bước 1: f(1) = 1; f(2) = 2×1 + 1 = 3; f(3) = 2×3 + 1 = 7.',
      'Bước 2: f(4) = 2×7 + 1 = 15; f(5) = 2×15 + 1 = 31.',
      'Kết luận: Giá trị f(5) = 31 (tương ứng 2⁵ - 1).',
    ],
    xp: 55,
    damageToBoss: 35,
    damageToPlayer: 30,
  },

  // ============================================
  // 2. LÝ THUYẾT ĐỒ THỊ & CÂY KHUNG NHỎ NHẤT
  // ============================================
  {
    id: 'graph-1',
    topic: 'graph',
    difficulty: 'Dễ',
    inputMode: 'choice',
    prompt:
      'Một đồ thị vô hướng liên thông có 8 đỉnh là một Cây khung (Spanning Tree) khi và chỉ khi nó có đúng bao nhiêu cạnh?',
    options: ['6 cạnh', '7 cạnh', '8 cạnh', '9 cạnh'],
    correctIndex: 1,
    hint: 'Một cây có V đỉnh luôn có ít hơn số đỉnh đúng 1 cạnh để vừa liên thông vừa không có chu trình.',
    steps: [
      'Bước 1: Theo định nghĩa, cây khung của đồ thị liên thông V đỉnh phải đi qua tất cả V đỉnh và không chứa chu trình.',
      'Bước 2: Mọi cây có V đỉnh luôn có chính xác V - 1 cạnh.',
      'Kết luận: Với V = 8 đỉnh, số cạnh của cây khung là 8 - 1 = 7 cạnh.',
    ],
    xp: 25,
    damageToBoss: 25,
    damageToPlayer: 20,
  },
  {
    id: 'graph-2',
    topic: 'graph',
    difficulty: 'Dễ',
    inputMode: 'number',
    prompt:
      'Sử dụng thuật toán Kruskal, hãy tính TỔNG TRỌNG SỐ của Cây khung nhỏ nhất (MST) cho đồ thị 4 đỉnh {A, B, C, D} trong sơ đồ bên dưới.',
    correctValue: 6,
    hint: 'Sắp xếp các cạnh từ nhỏ đến lớn: 1, 2, 3, 4, 5 rồi lần lượt chọn 3 cạnh không tạo chu trình.',
    steps: [
      'Bước 1: Sắp xếp cạnh theo trọng số tăng dần: B-C (1), A-B (2), C-D (3), B-D (4), A-C (5).',
      'Bước 2: Chọn B-C (1), sau đó A-B (2), sau đó C-D (3). Lúc này đã có đủ 3 cạnh nối cả 4 đỉnh mà không tạo chu trình.',
      'Kết luận: Tổng trọng số MST = 1 + 2 + 3 = 6.',
    ],
    xp: 35,
    damageToBoss: 30,
    damageToPlayer: 20,
    visual: {
      type: 'graph',
      label: 'Đồ thị vô hướng 4 đỉnh (MST)',
      nodes: [
        { id: 'A', x: 75, y: 45 },
        { id: 'B', x: 245, y: 45 },
        { id: 'C', x: 75, y: 165 },
        { id: 'D', x: 245, y: 165 },
      ],
      edges: [
        { from: 'A', to: 'B', weight: 2, highlightOnReveal: true },
        { from: 'A', to: 'C', weight: 5 },
        { from: 'B', to: 'C', weight: 1, highlightOnReveal: true },
        { from: 'B', to: 'D', weight: 4 },
        { from: 'C', to: 'D', weight: 3, highlightOnReveal: true },
      ],
    },
  },
  {
    id: 'graph-3',
    topic: 'graph',
    difficulty: 'Trung bình',
    inputMode: 'choice',
    prompt:
      'Áp dụng thuật toán Prim bắt đầu từ đỉnh A trên đồ thị bên dưới. Hai cạnh đầu tiên lần lượt được chọn vào cây khung là cặp cạnh nào?',
    options: [
      'A-B rồi A-C',
      'A-B rồi B-C',
      'B-C rồi D-E',
      'A-C rồi B-C',
    ],
    correctIndex: 1,
    hint: 'Ở bước 1 chỉ xét các cạnh kề với A. Sau khi chọn cạnh nhỏ nhất nối sang đỉnh mới, xét tập cạnh nối từ {A, đỉnh mới} ra ngoài.',
    steps: [
      'Bước 1: Bắt đầu tại tập đỉnh {A}, các cạnh đi ra là A-B (3) và A-C (6). Cạnh nhỏ nhất là A-B (3).',
      'Bước 2: Tập đỉnh hiện tại là {A, B}. Các cạnh nối ra ngoài là A-C (6), B-C (2) và B-D (5). Cạnh nhỏ nhất là B-C (2).',
      'Kết luận: Hai cạnh đầu tiên theo thứ tự thuật toán Prim là A-B rồi B-C.',
    ],
    xp: 40,
    damageToBoss: 30,
    damageToPlayer: 25,
    visual: {
      type: 'graph',
      label: 'Đồ thị Prim xuất phát từ A',
      nodes: [
        { id: 'A', x: 55, y: 105 },
        { id: 'B', x: 145, y: 42 },
        { id: 'C', x: 145, y: 168 },
        { id: 'D', x: 245, y: 72 },
        { id: 'E', x: 305, y: 158 },
      ],
      edges: [
        { from: 'A', to: 'B', weight: 3, highlightOnReveal: true },
        { from: 'A', to: 'C', weight: 6 },
        { from: 'B', to: 'C', weight: 2, highlightOnReveal: true },
        { from: 'B', to: 'D', weight: 5 },
        { from: 'C', to: 'D', weight: 4 },
        { from: 'C', to: 'E', weight: 7 },
        { from: 'D', to: 'E', weight: 1 },
      ],
    },
  },
  {
    id: 'graph-4',
    topic: 'graph',
    difficulty: 'Trung bình',
    inputMode: 'number',
    prompt:
      'Áp dụng thuật toán Dijkstra trên đồ thị vô hướng có trọng số dương bên dưới, tính độ dài đường đi ngắn nhất từ đỉnh A đến đỉnh E.',
    correctValue: 10,
    hint: 'Từ A đi qua C rồi vòng lên B trước khi sang D có ngắn hơn đi thẳng A-B không?',
    steps: [
      'Bước 1: Từ A, dist(C) = 2, dist(B) = 4. Xét C (nhỏ nhất): qua cạnh C-B (1), cập nhật dist(B) = min(4, 2 + 1) = 3.',
      'Bước 2: Từ B (dist = 3), đi qua B-D (5) cho dist(D) = 3 + 5 = 8 (tốt hơn đường A-C-D = 2 + 8 = 10).',
      'Bước 3: Từ D (dist = 8), đi qua D-E (2) cho dist(E) = 8 + 2 = 10 (tốt hơn A-C-E = 12).',
      'Kết luận: Đường đi ngắn nhất A → C → B → D → E có tổng độ dài là 10.',
    ],
    xp: 45,
    damageToBoss: 30,
    damageToPlayer: 25,
    visual: {
      type: 'graph',
      label: 'Đồ thị tìm đường ngắn nhất A → E',
      nodes: [
        { id: 'A', x: 50, y: 105 },
        { id: 'B', x: 145, y: 42 },
        { id: 'C', x: 145, y: 168 },
        { id: 'D', x: 245, y: 65 },
        { id: 'E', x: 310, y: 145 },
      ],
      edges: [
        { from: 'A', to: 'B', weight: 4 },
        { from: 'A', to: 'C', weight: 2, highlightOnReveal: true },
        { from: 'C', to: 'B', weight: 1, highlightOnReveal: true },
        { from: 'B', to: 'D', weight: 5, highlightOnReveal: true },
        { from: 'C', to: 'D', weight: 8 },
        { from: 'C', to: 'E', weight: 10 },
        { from: 'D', to: 'E', weight: 2, highlightOnReveal: true },
      ],
    },
  },
  {
    id: 'graph-5',
    topic: 'graph',
    difficulty: 'Khó',
    inputMode: 'choice',
    prompt:
      'Duyệt đồ thị bên dưới theo chiều rộng (BFS) xuất phát từ đỉnh 1 (khi đẩy vào hàng đợi luôn ưu tiên đỉnh có chỉ số nhỏ hơn trước). Thứ tự thăm các đỉnh là gì?',
    options: [
      '1 → 2 → 4 → 5 → 3 → 6',
      '1 → 2 → 3 → 4 → 5 → 6',
      '1 → 3 → 2 → 6 → 4 → 5',
      '1 → 2 → 3 → 6 → 4 → 5',
    ],
    correctIndex: 1,
    hint: 'BFS dùng hàng đợi (Queue - FIFO), thăm hết tất cả các đỉnh ở tầng khoảng cách 1 trước khi sang tầng 2.',
    steps: [
      'Bước 1: Đưa 1 vào hàng đợi, lấy 1 ra thăm rồi nạp các đỉnh kề là 2 và 3.',
      'Bước 2: Lấy 2 ra thăm, nạp các đỉnh kề 4 và 5. Hàng đợi còn [3, 4, 5].',
      'Bước 3: Lấy 3 ra thăm, nạp đỉnh kề 6. Sau đó lần lượt lấy 4, 5, 6.',
      'Kết luận: Thứ tự BFS chuẩn là 1 → 2 → 3 → 4 → 5 → 6.',
    ],
    xp: 45,
    damageToBoss: 35,
    damageToPlayer: 25,
    visual: {
      type: 'graph',
      label: 'Cấu trúc cây phân tầng BFS',
      nodes: [
        { id: '1', x: 180, y: 34 },
        { id: '2', x: 110, y: 100 },
        { id: '3', x: 255, y: 100 },
        { id: '4', x: 65, y: 170 },
        { id: '5', x: 155, y: 170 },
        { id: '6', x: 255, y: 170 },
      ],
      edges: [
        { from: '1', to: '2', highlightOnReveal: true },
        { from: '1', to: '3', highlightOnReveal: true },
        { from: '2', to: '4', highlightOnReveal: true },
        { from: '2', to: '5', highlightOnReveal: true },
        { from: '3', to: '6', highlightOnReveal: true },
      ],
    },
  },
  {
    id: 'graph-6',
    topic: 'graph',
    difficulty: 'Khó',
    inputMode: 'number',
    prompt:
      'Tính tổng trọng số Cây khung nhỏ nhất (MST) của đồ thị 5 đỉnh {A, B, C, D, E} trong sơ đồ bên dưới.',
    correctValue: 10,
    hint: 'Dùng Kruskal chọn 4 cạnh nhỏ nhất không tạo chu trình từ tập trọng số {1, 2, 3, 4, 5, 6, 7}.',
    steps: [
      'Bước 1: Lần lượt chọn 4 cạnh nhỏ nhất theo Kruskal: D-E (1), B-C (2), A-B (3), C-D (4).',
      'Bước 2: Cả 4 cạnh này nối 5 đỉnh thành một cây liên thông và không tạo chu trình nào.',
      'Kết luận: Tổng trọng số MST = 1 + 2 + 3 + 4 = 10.',
    ],
    xp: 55,
    damageToBoss: 35,
    damageToPlayer: 30,
    visual: {
      type: 'graph',
      label: 'Đồ thị 5 đỉnh tìm tổng MST',
      nodes: [
        { id: 'A', x: 55, y: 105 },
        { id: 'B', x: 145, y: 42 },
        { id: 'C', x: 145, y: 168 },
        { id: 'D', x: 245, y: 72 },
        { id: 'E', x: 305, y: 158 },
      ],
      edges: [
        { from: 'A', to: 'B', weight: 3, highlightOnReveal: true },
        { from: 'A', to: 'C', weight: 6 },
        { from: 'B', to: 'C', weight: 2, highlightOnReveal: true },
        { from: 'B', to: 'D', weight: 5 },
        { from: 'C', to: 'D', weight: 4, highlightOnReveal: true },
        { from: 'C', to: 'E', weight: 7 },
        { from: 'D', to: 'E', weight: 1, highlightOnReveal: true },
      ],
    },
  },

  // ==========================
  // 3. XÁC SUẤT & TỔ HỢP
  // ==========================
  {
    id: 'prob-1',
    topic: 'probability',
    difficulty: 'Dễ',
    inputMode: 'number',
    prompt:
      'Một robot xuất phát ở góc dưới-trái (0, 0) và cần đi tới đích góc trên-phải (3, 2) trên lưới ô vuông 3×2. Mỗi bước chỉ được đi sang phải 1 bước hoặc đi lên 1 bước. Có bao nhiêu đường đi khác nhau?',
    correctValue: 10,
    unit: 'đường',
    hint: 'Mỗi đường đi hợp lệ gồm đúng 5 bước (3 bước sang phải và 2 bước đi lên). Tính tổ hợp C(5, 2).',
    steps: [
      'Bước 1: Để đi từ (0, 0) tới (3, 2), robot phải thực hiện tổng cộng 3 + 2 = 5 bước.',
      'Bước 2: Chỉ cần chọn vị trí của 2 bước đi lên trong 5 bước (3 bước còn lại tự động là sang phải).',
      'Kết luận: Số đường đi là C(5, 2) = (5 × 4) / 2 = 10.',
    ],
    xp: 30,
    damageToBoss: 25,
    damageToPlayer: 20,
    visual: {
      type: 'grid',
      cols: 3,
      rows: 2,
      startLabel: '(0,0)',
      endLabel: '(3,2)',
      label: 'Lưới bước đi robot 3×2',
    },
  },
  {
    id: 'prob-2',
    topic: 'probability',
    difficulty: 'Dễ',
    inputMode: 'choice',
    prompt:
      'Tung đồng thời 2 con xúc xắc 6 mặt cân đối. Xác suất để tổng số chấm trên hai mặt bằng 7 là bao nhiêu?',
    options: ['1/12', '1/6', '7/36', '1/4'],
    correctIndex: 1,
    hint: 'Đếm số cặp (x, y) từ 1..6 sao cho x + y = 7 rồi chia cho tổng số kết quả có thể là 36.',
    steps: [
      'Bước 1: Tổng số kết quả có thể xảy ra là 6 × 6 = 36.',
      'Bước 2: Các cặp có tổng bằng 7 gồm: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) — có 6 cặp.',
      'Kết luận: Xác suất cần tìm là 6 / 36 = 1/6.',
    ],
    xp: 30,
    damageToBoss: 25,
    damageToPlayer: 20,
  },
  {
    id: 'prob-3',
    topic: 'probability',
    difficulty: 'Trung bình',
    inputMode: 'number',
    prompt:
      'Trong một đội kỹ thuật gồm 40 lập trình viên, có 25 người dùng Python, 18 người dùng C++ và 7 người không dùng cả hai ngôn ngữ này. Hỏi có bao nhiêu người dùng CẢ Python và C++?',
    correctValue: 10,
    unit: 'người',
    hint: 'Trước tiên tính số người dùng ít nhất 1 trong 2 ngôn ngữ, sau đó áp dụng công thức bù trừ |A ∩ B| = |A| + |B| - |A ∪ B|.',
    steps: [
      'Bước 1: Số người dùng ít nhất một trong hai ngôn ngữ là 40 - 7 = 33 người.',
      'Bước 2: Áp dụng nguyên lý bù trừ: số người dùng cả hai = 25 + 18 - 33 = 10.',
      'Kết luận: Có 10 lập trình viên sử dụng cả Python và C++.',
    ],
    xp: 40,
    damageToBoss: 30,
    damageToPlayer: 25,
  },
  {
    id: 'prob-4',
    topic: 'probability',
    difficulty: 'Trung bình',
    inputMode: 'choice',
    prompt:
      'Một hộp đựng 4 bi xanh và 2 bi đỏ. Rút ngẫu nhiên KHÔNG hoàn lại lần lượt 2 viên bi. Xác suất để cả 2 viên rút ra đều là bi xanh là bao nhiêu?',
    options: ['4/9', '2/5', '1/3', '3/10'],
    correctIndex: 1,
    hint: 'Nhân xác suất lần 1 rút được bi xanh (4/6) với xác suất có điều kiện lần 2 rút được bi xanh (3/5).',
    steps: [
      'Bước 1: Xác suất viên thứ nhất là bi xanh: 4/6 = 2/3.',
      'Bước 2: Vì không hoàn lại, trong hộp còn 3 bi xanh trên tổng 5 bi, nên xác suất viên thứ hai là bi xanh: 3/5.',
      'Kết luận: Xác suất cả hai cùng xanh là (2/3) × (3/5) = 6/15 = 2/5.',
    ],
    xp: 45,
    damageToBoss: 30,
    damageToPlayer: 25,
  },
  {
    id: 'prob-5',
    topic: 'probability',
    difficulty: 'Khó',
    inputMode: 'choice',
    prompt:
      'Một bài kiểm tra nhanh cho kết quả dương tính với 90% ứng viên nắm vững thuật toán, nhưng cũng báo dương tính nhầm với 20% ứng viên chưa nắm vững. Biết rằng chỉ có 30% tổng số ứng viên thực sự nắm vững. Nếu một người có kết quả dương tính, xác suất người đó thực sự nắm vững là xấp xỉ bao nhiêu?',
    options: ['45.0%', '65.9%', '73.2%', '90.0%'],
    correctIndex: 1,
    hint: 'Dùng định lý Bayes: P(Vững | +) = P(Vững ∩ +) / [P(Vững ∩ +) + P(Chưa vững ∩ +)].',
    steps: [
      'Bước 1: Tỷ lệ vừa nắm vững vừa dương tính: 0.30 × 0.90 = 0.27.',
      'Bước 2: Tỷ lệ chưa vững nhưng dương tính nhầm: 0.70 × 0.20 = 0.14.',
      'Bước 3: Tổng tỷ lệ dương tính: 0.27 + 0.14 = 0.41.',
      'Kết luận: P(Vững | +) = 0.27 / 0.41 ≈ 65.85% (làm tròn 65.9%).',
    ],
    xp: 55,
    damageToBoss: 35,
    damageToPlayer: 30,
  },
  {
    id: 'prob-6',
    topic: 'probability',
    difficulty: 'Khó',
    inputMode: 'number',
    prompt:
      'Trong một ngăn kéo tối có 6 chiếc tất đen, 8 chiếc tất trắng và 4 chiếc tất xanh dương. Cần lấy ra ngẫu nhiên ít nhất bao nhiêu chiếc tất để CHẮC CHẮN có ít nhất 1 đôi tất cùng màu?',
    correctValue: 4,
    unit: 'chiếc',
    hint: 'Áp dụng nguyên lý chuồng bồ câu với 3 màu khác nhau (xét trường hợp xấu nhất không trùng màu).',
    steps: [
      'Bước 1: Có tổng cộng 3 màu tất khác nhau (3 "chuồng").',
      'Bước 2: Trong trường hợp xui rủi nhất, 3 chiếc tất đầu tiên lấy ra có thể gồm đủ 3 màu (1 đen, 1 trắng, 1 xanh).',
      'Kết luận: Chiếc tất thứ 4 bắt buộc phải trùng với một trong 3 màu đã lấy, nên tối thiểu cần 4 chiếc.',
    ],
    xp: 45,
    damageToBoss: 35,
    damageToPlayer: 25,
  },
];

export function getQuestionsForTopic(topic: TopicId): Question[] {
  if (topic === 'all') {
    const logicQs = QUESTIONS.filter((q) => q.topic === 'logic').slice(0, 3);
    const graphQs = QUESTIONS.filter((q) => q.topic === 'graph').slice(0, 3);
    const probQs = QUESTIONS.filter((q) => q.topic === 'probability').slice(0, 3);
    return [
      logicQs[0],
      graphQs[0],
      probQs[0],
      logicQs[1],
      graphQs[1],
      probQs[1],
      logicQs[2],
      graphQs[2],
      probQs[2],
    ];
  }
  return QUESTIONS.filter((q) => q.topic === topic);
}
