import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface RulesViewProps {
  onBackToTopics: () => void;
}

export const RulesView: React.FC<RulesViewProps> = ({ onBackToTopics }) => {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-10">
      <div className="rounded-2xl border border-slate-800 bg-[#11192C] p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-50">
              Quy tắc Đấu Trường Thuật Toán
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Cơ chế chiến đấu theo lượt, tính sát thương và hệ số chuỗi thắng (combo)
            </p>
          </div>
          <button
            type="button"
            onClick={onBackToTopics}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-slate-500 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Về chọn chủ đề</span>
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <section className="rounded-xl border border-slate-800 bg-[#0B1120] p-5">
            <h2 className="font-display text-base font-bold text-slate-100">
              01. Vòng lặp chiến đấu theo lượt
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Mỗi trận đấu khởi đầu với 100 HP cho người chơi và 120 HP cho Boss
              chuyên đề (hoặc 210 HP ở Đấu trường Tổng hợp). Chọn đáp án đúng hoặc
              nhập giá trị chính xác để gây 25–35 sát thương lên Boss.
            </p>
          </section>

          <section className="rounded-xl border border-slate-800 bg-[#0B1120] p-5">
            <h2 className="font-display text-base font-bold text-slate-100">
              02. Chuỗi thắng (Combo) &amp; Điểm XP
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Mỗi câu đúng liên tiếp tăng hệ số thưởng XP thêm +0.25 (tối đa x2.0 ở
              chuỗi 5+). Từ chuỗi 3 trở lên, mỗi đòn đánh còn gây thêm +5 sát
              thương chí mạng. Trả lời sai đặt lại chuỗi về 0.
            </p>
          </section>

          <section className="rounded-xl border border-slate-800 bg-[#0B1120] p-5">
            <h2 className="font-display text-base font-bold text-slate-100">
              03. Điều kiện thắng và thua
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Trận đấu kết thúc ngay lập tức khi HP Boss hoặc HP người chơi chạm 0.
              Nếu hết bộ câu hỏi mà Boss vẫn còn HP, phần thắng thuộc về Boss. Bạn
              luôn xem được giải thích từng bước sau mỗi lượt trước khi sang câu mới.
            </p>
          </section>

          <section className="rounded-xl border border-slate-800 bg-[#0B1120] p-5">
            <h2 className="font-display text-base font-bold text-slate-100">
              04. Tùy chọn Tính giờ &amp; Gợi ý
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Mặc định không giới hạn thời gian để bạn thoải mái suy luận, hoặc có thể
              bật bộ đếm 30 giây/câu trước khi vào trận. Khi tích lũy đủ 15 XP trong
              trận, bạn có thể dùng nút Mở gợi ý trước khi khóa đáp án.
            </p>
          </section>
        </div>

        <div className="mt-6 rounded-xl border border-slate-800 bg-[#0B1120] p-4 text-xs text-slate-400">
          Phím tắt hỗ trợ trên máy tính: nhấn phím <kbd className="font-mono text-slate-200">1</kbd>–<kbd className="font-mono text-slate-200">4</kbd> để chọn nhanh đáp án trắc nghiệm và <kbd className="font-mono text-slate-200">Enter</kbd> để qua lượt tiếp theo.
        </div>
      </div>
    </main>
  );
};
