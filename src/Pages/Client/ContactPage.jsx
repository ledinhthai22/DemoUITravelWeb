import { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  Headphones,
  ShieldCheck,
  Building2,

} from 'lucide-react';

import HeroSection from '~/components/Hero/HeroSection';
import SelectField from '~/components/UI/Form/SelectField';
import InputField from '~/components/UI/Form/InputField';
const TOPICS = [
  'Tư vấn tour trong nước',
  'Tư vấn tour nước ngoài',
  'Đặt khách sạn / Resort',
  'Dịch vụ visa',
  'Hợp tác kinh doanh',
  'Khác',
];

const SUPPORT_TOPICS = [
  {
    icon: MessageCircle,
    title: 'Tư vấn hành trình',
    desc: 'Gợi ý tour, điểm đến và lịch trình phù hợp với nhu cầu của bạn.',
  },
  {
    icon: Building2,
    title: 'Đặt phòng khách sạn',
    desc: 'Hỗ trợ chọn khách sạn, resort và phòng phù hợp với ngân sách.',
  },
  {
    icon: ShieldCheck,
    title: 'Chính sách & thanh toán',
    desc: 'Giải đáp về hoàn hủy, thanh toán, xác nhận dịch vụ và bảo hiểm.',
  },
  {
    icon: Headphones,
    title: 'Hỗ trợ sau đặt chỗ',
    desc: 'Theo dõi yêu cầu, cập nhật thông tin và hỗ trợ trong chuyến đi.',
  },
];

const FAQS = [
  {
    q: 'Tôi nên liên hệ trước bao lâu để được tư vấn tour?',
    a: 'Bạn nên liên hệ trước 7–14 ngày để chúng tôi có đủ thời gian tư vấn lịch trình, kiểm tra chỗ và chuẩn bị các thông tin cần thiết.',
  },
  {
    q: 'Sau khi gửi form liên hệ thì bao lâu được phản hồi?',
    a: 'Thông thường chúng tôi phản hồi trong vòng 24 giờ làm việc. Với yêu cầu khẩn, bạn nên gọi trực tiếp hotline để được hỗ trợ nhanh hơn.',
  },
  {
    q: 'Có hỗ trợ thiết kế tour riêng không?',
    a: 'Có. Chúng tôi hỗ trợ thiết kế hành trình riêng cho cá nhân, gia đình hoặc nhóm doanh nghiệp theo thời gian, ngân sách và nhu cầu cụ thể.',
  },
  {
    q: 'Tôi có thể đặt khách sạn riêng mà không đặt tour không?',
    a: 'Có. Bạn có thể đặt riêng khách sạn, resort hoặc combo lưu trú tùy theo điểm đến và thời gian dự kiến.',
  },
];

function SectionTitle({ eyebrow, title, description, center = false }) {
  return (
    <div className={center ? 'mx-auto mb-10 max-w-2xl text-center' : 'mb-8 max-w-3xl'}>
      {eyebrow && (
        <p className="text-xs font-black uppercase tracking-[3px] text-blue-600">
          {eyebrow}
        </p>
      )}

      <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-3 text-sm leading-7 text-slate-500 md:text-base">
          {description}
        </p>
      )}
    </div>
  );
}



function SupportTopicCard({ item }) {
  const Icon = item.icon;

  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-100 hover:shadow-lg">
      <div className="mb-5 flex h-13 w-13 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
        <Icon size={26} />
      </div>

      <h3 className="text-lg font-black text-slate-900">
        {item.title}
      </h3>

      <p className="mt-3 text-sm leading-6 text-slate-500">
        {item.desc}
      </p>
    </div>
  );
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-slate-100 last:border-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="group flex w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span className="text-sm font-bold text-slate-800 transition group-hover:text-blue-600 md:text-base">
          {q}
        </span>

        <ChevronDown
          size={18}
          className={`shrink-0 text-slate-400 transition-transform duration-300 ${open ? 'rotate-180 text-blue-600' : ''
            }`}
        />
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-40 pb-5 opacity-100' : 'max-h-0 opacity-0'
          }`}
      >
        <p className="text-sm leading-7 text-slate-500">
          {a}
        </p>
      </div>
    </div>
  );
}



export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    topic: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 900));

    setLoading(false);
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setForm({
      name: '',
      email: '',
      phone: '',
      topic: '',
      message: '',
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <HeroSection
        title="Liên hệ với chúng tôi"
        subtitle="Đội ngũ Lối Riêng Travel luôn sẵn sàng tư vấn tour, khách sạn và hành trình phù hợp cho bạn"
        background="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1600&auto=format&fit=crop"
        badge="Hỗ trợ khách hàng"
        stats={[
          { value: '24h', label: 'Thời gian phản hồi' },
          { value: '24/7', label: 'Hỗ trợ khẩn cấp' },
          { value: '10K+', label: 'Khách đã tư vấn' },
          { value: '4.8★', label: 'Đánh giá' },
        ]}
        showSearchBar={false}
      />



      <section className="bg-slate-50 py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 md:px-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <SectionTitle
              eyebrow="Gửi yêu cầu"
              title="Bạn cần tư vấn hành trình?"
              description="Hãy để lại thông tin, đội ngũ của chúng tôi sẽ liên hệ để tư vấn tour, khách sạn hoặc dịch vụ phù hợp nhất với nhu cầu của bạn."
            />

            <div className="overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-sm">
              <iframe
                title="Vị trí văn phòng"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.4499568883206!2d106.69748387480708!3d10.776889789381693!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f4670702e31%3A0xa5777fb3a4f59a!2zMTIzIEzDqiBM4bujaSwgQuG6v24gTmdow6ksIFF14bqtbiAxLCBUaMOgbmggcGjhu5EgSOG7kyBDaMOtIE1pbmgsIFZp4buHdCBOYW0!5e0!3m2!1svi!2s!4v1700000000000!5m2!1svi!2s"
                width="100%"
                height="420"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
              <p className="text-sm font-bold text-slate-900">
                Kết nối mạng xã hội
              </p>

              <div className="mt-4 flex flex-wrap gap-3">
                {['Facebook', 'Instagram', 'Youtube'].map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-500 transition hover:border-blue-500 hover:text-blue-600"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-[2rem] border border-slate-100 bg-white p-5 shadow-xl shadow-slate-200/60 md:p-7">
              {submitted ? (
                <div className="py-16 text-center">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
                    <CheckCircle2 size={32} className="text-emerald-500" />
                  </div>

                  <h3 className="text-2xl font-black text-slate-900">
                    Gửi thành công!
                  </h3>

                  <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-slate-500">
                    Chúng tôi đã nhận được thông tin và sẽ phản hồi trong vòng 24 giờ làm việc.
                  </p>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-8 text-sm font-bold text-blue-600 underline underline-offset-4 hover:text-blue-700"
                  >
                    Gửi tin nhắn khác
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="mb-6">
                    <p className="text-xs font-black uppercase tracking-[3px] text-blue-600">
                      Form liên hệ
                    </p>

                    <h3 className="mt-2 text-2xl font-black text-slate-900">
                      Chúng tôi lắng nghe bạn
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      Điền thông tin bên dưới để nhận tư vấn nhanh nhất.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <InputField
                      label="Họ và tên"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Nguyễn Văn A"
                      required
                    />

                    <InputField
                      label="Số điện thoại"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="090 123 4567"
                    />
                  </div>

                  <InputField
                    label="Email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="email@example.com"
                    required
                  />

                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500">
                      Chủ đề <span className="text-red-400">*</span>
                    </label>

                    <div className="relative">
                      <SelectField
                        value={form.topic}
                        onChange={(value) =>
                          setForm((prev) => ({
                            ...prev,
                            topic: value,
                          }))
                        }
                        options={TOPICS.map((topic) => ({
                          value: topic,
                          label: topic,
                        }))}
                        placeholder="Chọn chủ đề..."
                        error={!form.topic && submitted ? 'Vui lòng chọn chủ đề.' : ''}
                      />

                      <ChevronDown
                        size={16}
                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {TOPICS.slice(0, 4).map((topic) => (
                      <button
                        key={topic}
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            topic,
                          }))
                        }
                        className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${form.topic === topic
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-slate-200 text-slate-500 hover:border-blue-300 hover:text-blue-600'
                          }`}
                      >
                        {topic}
                      </button>
                    ))}
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500">
                      Nội dung <span className="text-red-400">*</span>
                    </label>

                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Mô tả yêu cầu hoặc câu hỏi của bạn..."
                      className="w-full resize-none rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {loading ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                        Đang gửi...
                      </>
                    ) : (
                      <>
                        Gửi tin nhắn
                        <Send size={16} />
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs text-slate-400">
                    Chúng tôi phản hồi trong vòng{' '}
                    <span className="font-semibold text-slate-600">
                      24 giờ làm việc
                    </span>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <SectionTitle
            eyebrow="Chúng tôi có thể hỗ trợ"
            title="Chọn đúng nhu cầu để được tư vấn nhanh hơn"
            description="Từ tour, khách sạn đến dịch vụ sau đặt chỗ, đội ngũ hỗ trợ luôn sẵn sàng đồng hành với bạn."
            center
          />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {SUPPORT_TOPICS.map((item) => (
              <SupportTopicCard key={item.title} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-4xl px-4 md:px-8">
          <SectionTitle
            eyebrow="Câu hỏi thường gặp"
            title="Bạn cần biết gì trước khi liên hệ?"
            description="Một số thông tin thường được khách hàng hỏi khi cần tư vấn tour, khách sạn hoặc dịch vụ du lịch."
            center
          />

          <div className="rounded-[2rem] border border-slate-100 bg-white px-6 shadow-sm md:px-8">
            {FAQS.map((faq) => (
              <FaqItem key={faq.q} {...faq} />
            ))}
          </div>
        </div>
      </section>


    </div>
  );
}