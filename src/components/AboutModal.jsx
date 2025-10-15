import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';
import Modal from './Modal';

const AboutModal = ({ isOpen, onClose }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const sections = [
    {
      title: 'サービス概要',
      content: `本サービスは歌ってみたにおけるVocal Mixingを行います。
基本的なMixing、マスタリングに加え、プランに応じてピッチタイミング補正、ハモリ生成、エフェクト加工、カットアップ等が含まれます。
プランについては下記の通りです。

Simple Plan(2500円)…
・簡易Mix,マスタリング
・簡易ピッチタイミング補正
・簡易ハモリ生成

Balance Plan(5000円)…
・通常Mix,マスタリング
・ピッチタイミング補正
・ハモリ生成
・簡易エフェクト加工

Complete Plan(8000円)…
・高度なMix,マスタリング
・ピッチタイミング補正
・ハモリ生成
・高度なエフェクト加工
・カットアップ
・優先納品

Option…
・動画エンコード(1000円)
・コラボ料金(一人増えるごとに+3000円)
・ご相談(無料)*Discordを使用したヒアリングも可`
    },
    {
      title: 'ご依頼の流れ',
      content: `ご依頼詳細確認(歌唱曲、ご希望詳細、その他要望)
↓
料金のご確認
↓
納期設定
↓
料金お支払い、作業開始
↓
完成品お渡しorリテイク(3回まで無料、それ以降+1500円)

となります`
    },
    {
      title: '納期',
      content: `最短1日～納品可能です。追加料金はありません。
ただしタイミングによって１日での受付不可となりますので要ご相談となります。`
    },
    {
      title: 'お支払い方法',
      content: `銀行振込,バーコード決済,Amazonギフトコードにて受け付けております。
バーコード決済に関しては下記対応可能、(可能なものであれば)ポイントでの支払いも可能です。

・PayPay
・楽天Pay
・d払い
・au Pay
・メルペイ

万が一記載のない方法での決済方法をご希望される場合でも受け付けられる場合ありますのでお気軽にご相談ください。`
    }
  ];

  const toggleSection = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="サービス詳細">
      <div className="faq-container">
        {sections.map((section, index) => (
          <div key={index} className="faq-item">
            <button
              className={`faq-question ${openIndex === index ? 'active' : ''}`}
              onClick={() => toggleSection(index)}
            >
              <span>{section.title}</span>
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
                  <p style={{ whiteSpace: 'pre-line' }}>{section.content}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </Modal>
  );
};

export default AboutModal;
