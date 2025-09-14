import ServesCard from "./ServesCard";
import WordUnderline from "./WordUnderline";

const serves = [
    {
      id: 1,
      title: "تصميم الهوية التجارية",
      message:"نساعدك في بناء هوية قوية ومميزة تساعد في تمييز علامتك التجارية وجذب جمهورك المستهدف بثقة واحترافية.",
        img: "/serves/design.svg",
    },
    {
      id: 2,
      title: " تطوير المواقع الاكترونية",
      message:"نمتلك فريق كامل ومتخصص في تطوير وتصميم المواقع والمتاجر الإلكترونية.",
        img: "/serves/dev.svg",
    },
    {
      id: 3,
      title: "التسويق الإلكتروني",
      message: "نُقدم جميع خدمات التسويق الإلكتروني علي جميع مواقع التواصل الإجتماعي المختلفة، ومحركات البحث.",
        img: "/serves/marketing.svg",
    },
    {
      id: 4,
      title: "أرشفة الموقع",
      message:"لدينا اكثر الطرق فاعلية لتحسين ترتيب ظهور موقعك على محركات البحث.",
        img: "/serves/seo.svg",
    },
    {
      id: 5,
      title: "فيديوهات الموشن جرافيك",
      message:"تحرص شركة Curve Agency علي تقديم خدمة تصميم فيديوهات الموشن جرافيك بأعلى جودة.",
        img: "/serves/mo-ger.svg",
    },
    {
      id: 6,
      title: "إدارة صفحات مواقع التواصل الإجتماعي",
      message:"ندير صفحاتك باحترافية كبيرة لنضمن لك التواجد بفعالية مع جمهورك.",
        img: "/serves/design.svg",
    },
  ];

export default function ServesSection() {
  return (
    <div className="mt-32 px-4 " id="service">
      <div className="text-end relative z-10 text-white selection:bg-lightYellow selection:text-gray-800">
        <p className="text-lg md:text-2xl font-bold"> <WordUnderline word={"خدمتنا"}/> اكتشف</p>
      </div>

      <div className="mt-16 w-full grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {serves.map((serve, i) => (
            <ServesCard i={i} key={serve.id} data={serve} />
          ))}
      </div>
    </div>
  )
}
 