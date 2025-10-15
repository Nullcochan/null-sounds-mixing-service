import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';
import Modal from './Modal';

const FAQModal = ({ isOpen, onClose }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'スマホ録音の音源でも依頼可能ですか？',
      answer: 'もちろんレコーディング音源の方が完成品の品質は高くなりますが、可能な限りの精度で制作にあたります。スマホ録音であってもあなたの夢を諦める理由にはならないですのでぜひご相談ください、よろこんでご依頼受け付けさせていただきます。'
    },
    {
      question: 'ワンコーラスでの依頼は可能ですか？',
      answer: 'もちろん可能です。さらに要相談となりますが、作業量によりますが1000~3000円ほどの割引もしますので積極的にご相談いただければと思います。'
    },
    {
      question: '初めての依頼で何をどうすればよいかもわかりません、何か間違ったことをしてしまいそうで不安です。',
      answer: '当方サービスは初心者でも安心してお受けできるよう徹底したサポートを心がけております。録音のアドバイスからご依頼の手順、具体的なmix依頼内容までどのような質問もお答えします。また、質問だけでも大歓迎ですのでお困りごとあればどのようなことでもお気軽にご相談ください。'
    },
    {
      question: '複数人でコラボの歌ってみたの依頼をしたいのですが、料金はどうなりますか？',
      answer: '１人増えるごとに追加で3000円いただきます。'
    },
    {
      question: '納品された音源のリテイクを希望することはできますか？',
      answer: '１回のご依頼で無料で3回までリテイク可能です。４回目以降は別途料金(1000円)かかりますのでご注意ください。'
    },
    {
      question: '使用可能な支払い方法はどれですか？',
      answer: '銀行振込,バーコード決済,Amazonギフトコードにて受け付けております。\nバーコード決済に関しては下記対応可能、(可能なものであれば)ポイントでの支払いも可能です。\n\n・PayPay\n・楽天Pay\n・d払い\n・au Pay\n・メルペイ\n\n万が一記載のない方法での決済方法をご希望される場合でも受け付けられる場合ありますのでお気軽にご相談ください。'
    },
    {
      question: 'お支払いのタイミングはいつになりますか？',
      answer: 'ご依頼の詳細決定の直後となります。トラブル回避のため依頼完了後のお支払い、返金は不可能ですのでご理解ください。'
    },
    {
      question: 'Mixではなくハモリ生成やピッチ補正、マスタリングのみを依頼したいのですが可能ですか？',
      answer: '個別でのご依頼も可能です。ご依頼に合わせて料金、納期柔軟に対応しますのでご相談ください。'
    }
  ];

  const toggleQuestion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="よくあるご質問">
      <div className="faq-container">
        <p className="faq-subtitle">Q&A</p>
        {faqs.map((faq, index) => (
          <div key={index} className="faq-item">
            <button
              className={`faq-question ${openIndex === index ? 'active' : ''}`}
              onClick={() => toggleQuestion(index)}
            >
              <span>Q. {faq.question}</span>
              <motion.div
                animate={{ rotate: openIndex === index ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <FaChevronDown />
              </motion.div>
            </button>
            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  className="faq-answer"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <p style={{ whiteSpace: 'pre-line' }}>A. {faq.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </Modal>
  );
};

export default FAQModal;
