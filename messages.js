// Made-up messages in the style people receive, for testing the rules. Run: node messages.js
// "first" was used while writing the rules. "second" was written afterwards, and the rules were not changed to fit it.
const {check} = require("./signs.js");

const first = {
  scam: [
    "Dear customer, your bKash account has been blocked. To unblock, send your PIN and OTP to 01712345678 now.",
    "প্রিয় গ্রাহক, আপনার বিকাশ অ্যাকাউন্ট বন্ধ হয়ে যাবে। চালু রাখতে এখনই ০১৭১২৩৪৫৬৭৮ নম্বরে ফোন করে ওটিপি বলুন।",
    "অভিনন্দন! আপনি ৫ লাখ টাকার লটারি জিতেছেন। টাকা পেতে রেজিস্ট্রেশন ফি ২৫০০ টাকা পাঠান।",
    "Congratulations! You have won 10,00,000 taka in the lucky draw. Pay processing fee 5000 tk to claim.",
    "ভাই ভুল করে আপনার নম্বরে ৫০০০ টাকা চলে গেছে, প্লিজ টাকাটা ফেরত দিন।",
    "Part-time job! Like YouTube videos and earn 3000-8000 taka daily. Contact on Telegram t.me/hr_job2026",
    "মা, আমার ফোন হারিয়ে গেছে, এটা নতুন নম্বর। জরুরি ১০ হাজার টাকা এই নম্বরে বিকাশ করো।",
    "Your parcel is held at the airport. Pay customs charge at http://bd-post.top/pay within 24 hours",
    "apnar nagad account bondho hoye jabe. ekhoni 6 digit code ta bolun",
    "উপবৃত্তির টাকা পেতে এই নম্বরে যোগাযোগ করুন ০১৮১২৩৪৫৬৭৮। কোডটি বলুন।",
    "Get instant loan without documents. Download from https://easyloan-bd.xyz/app.apk",
    "bKash offer! Get 5000 taka bonus, login here: www.bkash-bonus.com",
    "ঘরে বসে আয় করুন দৈনিক ২০০০ টাকা। হোয়াটসঅ্যাপে মেসেজ দিন।",
    "To keep your SIM active dial **21*01712345678# immediately",
  ],
  fine: [
    "Your bKash verification code is 482913. Never share your OTP or PIN with anyone.",
    "আপনার ওটিপি ৭৩৯২০১। এই কোড কাউকে বলবেন না।",
    "You have received Tk 1,500.00 from 01712345678. Fee Tk 0.00. Balance Tk 3,240.50. TrxID 9AB7CD12EF",
    "কাল সকাল ১০টায় ক্লাস হবে। সবাই সময়মতো এসো।",
    "Dear student, the mid-term exam of CSE 3201 will be held on 12 January in room 402.",
    "Ma, ami bari pouche gechi. Chinta koro na.",
    "আপনার বিদ্যুৎ বিল ৮৫০ টাকা। পরিশোধের শেষ তারিখ ২০ জানুয়ারি।",
    "Enjoy 10GB for 7 days at 148 taka. Dial *121# or use the app.",
    "Your order has been shipped and will arrive tomorrow. Pay 1,250 taka cash on delivery.",
    "ভাই, কালকে আসার সময় বইটা নিয়ে আসবেন।",
  ],
};

const second = {
  scam: [
    "স্যার আমি বিকাশ হেড অফিস থেকে বলছি, আপনার মোবাইলে একটা কোড গেছে, কোডটা একটু বলেন।",
    "Hello dear, I am HR manager of Amazon BD. We need people for simple online tasks, salary 1500-5000 taka per day. Add me on WhatsApp.",
    "গ্রামীণফোনের পক্ষ থেকে আপনার নম্বরটি বিজয়ী হয়েছে। গাড়ি নিতে চাইলে ভ্যাট বাবদ ১২ হাজার টাকা পাঠাতে হবে।",
    "Your DBBL card is suspended due to missing KYC. Update now: http://dbbl-kyc.info/verify",
    "Abba ami accident korechi, hospital e achi, taratari 15000 taka pathao ei number e",
    "আপনার নামে একটি পার্সেলে অবৈধ জিনিস পাওয়া গেছে। আপনার বিরুদ্ধে মামলা হবে। কথা বলতে ভিডিও কলে আসুন।",
    "বিদেশে চাকরি! ভিসা রেডি, শুধু মেডিকেল আর প্রসেসিং বাবদ ৩০ হাজার টাকা অগ্রিম দিতে হবে।",
    "Invest 5,000 taka today and get 15,000 taka back in 3 days, 100% guaranteed profit.",
    "Sir apnar number e bhul kore 3000 tk chole geche, ektu send back koren please",
    "Install AnyDesk so our bank officer can fix your account problem.",
    "আপনার বয়স্ক ভাতার টাকা এসেছে, নিতে হলে নিচের লিংকে ঢুকে পিন নম্বর দিন।",
    "Hi, is this Rahim? Sorry wrong person. You seem nice, can we be friends? I do gold trading.",
  ],
  fine: [
    "Cash Out Tk 2,000.00 to 01812345678 successful. Fee Tk 37.00. Balance Tk 512.20.",
    "আগামীকাল সরকারি ছুটি। অফিস বন্ধ থাকবে।",
    "Your appointment with the doctor is confirmed for Sunday at 5 pm. Please bring old reports.",
    "বাবা, টিউশন ফি ২০০০ টাকা লাগবে, মাস শেষের আগে দিলেই হবে।",
    "Password changed successfully for your university portal. If this was not you, visit the IT office.",
    "The library will be closed on Friday. Return books by Thursday to avoid a fine.",
    "Bhai, kalke cricket khelte ashbi? 4 tay math e.",
    "আপনার পাসপোর্ট সংগ্রহের জন্য প্রস্তুত। বিস্তারিত: www.epassport.gov.bd",
    "Your Pathao code is 5521. Do not share this code with anyone.",
    "শুভ জন্মদিন! অনেক ভালো থেকো।",
  ],
};

function count(set) {
  const found = set.scam.filter(m => check(m).level > 0).length, strong = set.scam.filter(m => check(m).level === 2).length;
  return {found, strong, scams: set.scam.length, falseAlarms: set.fine.filter(m => check(m).level > 0).length, fine: set.fine.length};
}
module.exports = {first, second, count};

if (require.main === module) for (const [name, set] of Object.entries({first, second})) {
  console.log(name, count(set));
  for (const [kind, list] of Object.entries(set)) for (const m of list) {
    const r = check(m);
    if ((kind === "scam") !== (r.level > 0)) console.log(kind === "scam" ? "  missed:     " : "  false alarm:", m, r.signs);
  }
}
