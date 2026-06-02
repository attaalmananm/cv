import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import ContactForm from '../components/ContactForm';
import './About.css';

const Home: React.FC = () => {
  useEffect(() => {
    document.title = "عطاالمنان محمد أحمد | محاسب ومحلل بيانات وخبير تقني";
  }, []);

  return (
    <main>
      <Hero />
      
      <section id="about" className="about">
        <div className="container">
          <h2 className="section-title">من أنا</h2>
          
          <div className="about-grid">
            <div className="about-card">
              <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary-color)' }}>المعلومات الشخصية</h3>
              <div className="info-item">
                <span className="info-label">الجنسية:</span>
                <span>سوداني</span>
              </div>
              <div className="info-item">
                <span className="info-label">العمر:</span>
                <span>27 عاماً</span>
              </div>
              <div className="info-item">
                <span className="info-label">الموقع:</span>
                <span>المنطقة الشرقية - الخفجي</span>
              </div>
              <div className="info-item">
                <span className="info-label">التعليم:</span>
                <span>بكالوريوس المحاسبة - جامعة ود مدني الأهلية</span>
              </div>
              <p style={{ marginTop: '1.5rem', lineHeight: '1.8' }}>
                خبير في التعامل مع التقنيات الحديثة، مع مهارة خاصة في تحليل البيانات باستخدام Microsoft Excel وإدارة الأنظمة التقنية بكفاءة عالية. شغوف بمجال الذكاء الاصطناعي وتوظيف أدواته لرفع الإنتاجية.
              </p>
            </div>

            <div className="about-card">
              <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary-color)' }}>الخبرات المهنية</h3>
              <div className="experience-list">
                <div className="experience-item">
                  <span className="exp-title">محاسب</span>
                  <span className="exp-company">بشتاء الخفجي</span>
                  <p className="exp-desc">خبرة في إدارة الحسابات والمتابعة المالية وتنظيم الإيرادات والمصروفات بدقة عالية.</p>
                </div>
                <div className="experience-item">
                  <span className="exp-title">موظف مبيعات</span>
                  <span className="exp-company">مصنع تاج العربية للخرسانة الجاهزة</span>
                  <p className="exp-desc">التعامل المباشر مع العملاء، إعداد عروض الأسعار الاحترافية ومتابعة عمليات البيع والتحصيل.</p>
                </div>
                <div className="experience-item">
                  <span className="exp-title">كاشير ومسؤول تسويق رقمي</span>
                  <p className="exp-desc">إدارة الحسابات الرقمية، إنشاء محتوى تسويقي لزيادة التفاعل، ومتابعة خدمة العملاء بفعالية.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="skills">
        <div className="container">
          <h2 className="section-title">مهاراتي وخبراتي التقنية</h2>
          <div className="skills-grid">
            <div className="skill-card">
              <h3>تحليل البيانات</h3>
              <p>Microsoft Excel (مستوى متقدم)</p>
            </div>
            <div className="skill-card">
              <h3>الأعمال المكتبية</h3>
              <p>مجموعة Microsoft Office بالكامل</p>
            </div>
            <div className="skill-card">
              <h3>الذكاء الاصطناعي</h3>
              <p>استخدام أدوات AI لزيادة الإنتاجية</p>
            </div>
            <div className="skill-card">
              <h3>الدعم التقني</h3>
              <p>تنصيب وصيانة أنظمة التشغيل</p>
            </div>
            <div className="skill-card">
              <h3>المحاسبة</h3>
              <p>إدارة الحسابات والتدقيق المالي</p>
            </div>
            <div className="skill-card">
              <h3>السمات الشخصية</h3>
              <p>التعلم السريع والعمل المنظم</p>
            </div>
          </div>
        </div>
      </section>

      <ContactForm />
    </main>
  );
};

export default Home;
