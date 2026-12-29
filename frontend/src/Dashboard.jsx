
import { useState, useEffect } from 'react'
import MyCrops from './MyCrops'
import AICropDoctor from './AICropDoctor'
import './Dashboard.css'

const translations = {
  en: {
    menu: 'MENU',
    overview: 'Overview',
    crops: 'My Crops',
    doctor: 'AI Crop Doctor',
    weather: 'Weather',
    market: 'Market Prices',
    schemes: 'Government Schemes',
    help: 'Need Help?',
    helpText: 'Smart farming starts with smart decisions.',
    logout: 'Logout',
    dashboard: 'Dashboard',
    welcome: 'Welcome back',
    welcomeText: 'Manage your farming activities and make smarter agricultural decisions with AgriVeda.',
    farmOverview: 'Farm Overview',
    overviewText: 'Your agriculture workspace at a glance.',
    myCrops: 'My Crops',
    cropStart: 'Start adding your crops',
    analysis: 'Crop Analysis',
    reports: 'AI reports generated',
    weatherUpdates: 'Weather Updates',
    connectWeather: 'Connect weather service',
    marketInsights: 'Market Insights',
    mandiData: 'Mandi data coming soon',
    tools: 'Explore Smart Farming Tools',
    toolsText: 'Useful tools to support your farming journey.',
    cropDescription: 'Keep track of your crops and farming activities.',
    doctorDescription: 'Get AI-assisted crop disease insights from leaf photos.',
    weatherDescription: 'Check weather information to plan farm activities.',
    marketDescription: 'Explore crop prices and agricultural market trends.',
    coming: 'Coming soon',
    activity: 'Recent Activity',
    emptyActivity: 'Your farming activities will appear here.',
    tip: 'FARMING TIP',
    tipTitle: 'Build better farming habits.',
    tipText: 'Keep records of your crops, irrigation and field observations to make informed decisions.',
    footer: 'Building a smarter future for Indian agriculture.',
    schemesTitle: 'Government Schemes',
    schemesText: 'Explore agriculture schemes from the Central and Maharashtra governments.',
    central: 'Central Government',
    maharashtra: 'Maharashtra Government',
    benefits: 'Benefits',
    eligibility: 'Eligibility',
    official: 'Official Website',
    verify: 'Check application status on the official portal',
    farmerAccount: 'Farmer Account',
    language: 'Language'
  },

  hi: {
    menu: 'मेन्यू',
    overview: 'मुख्य पृष्ठ',
    crops: 'मेरी फसलें',
    doctor: 'एआई फसल डॉक्टर',
    weather: 'मौसम',
    market: 'मंडी भाव',
    schemes: 'सरकारी योजनाएं',
    help: 'मदद चाहिए?',
    helpText: 'स्मार्ट खेती की शुरुआत सही फैसलों से होती है।',
    logout: 'लॉग आउट',
    dashboard: 'डैशबोर्ड',
    welcome: 'वापसी पर स्वागत है',
    welcomeText: 'AgriVeda के साथ अपनी खेती का प्रबंधन करें और बेहतर निर्णय लें।',
    farmOverview: 'खेती का विवरण',
    overviewText: 'आपकी खेती की जानकारी एक ही जगह।',
    myCrops: 'मेरी फसलें',
    cropStart: 'अपनी फसलें जोड़ना शुरू करें',
    analysis: 'फसल विश्लेषण',
    reports: 'एआई रिपोर्ट',
    weatherUpdates: 'मौसम अपडेट',
    connectWeather: 'मौसम सेवा जल्द उपलब्ध होगी',
    marketInsights: 'बाजार जानकारी',
    mandiData: 'मंडी डेटा जल्द उपलब्ध होगा',
    tools: 'स्मार्ट खेती के टूल',
    toolsText: 'आपकी खेती में मदद करने वाले उपयोगी टूल।',
    cropDescription: 'अपनी फसलों और खेती की गतिविधियों का रिकॉर्ड रखें।',
    doctorDescription: 'पत्तों की तस्वीर से एआई आधारित बीमारी की जानकारी पाएं।',
    weatherDescription: 'खेती की योजना के लिए मौसम की जानकारी देखें।',
    marketDescription: 'फसलों के भाव और बाजार के रुझान देखें।',
    coming: 'जल्द आ रहा है',
    activity: 'हाल की गतिविधियां',
    emptyActivity: 'आपकी खेती की गतिविधियां यहां दिखाई देंगी।',
    tip: 'खेती का सुझाव',
    tipTitle: 'खेती की अच्छी आदतें बनाएं।',
    tipText: 'बेहतर फैसलों के लिए फसल, सिंचाई और खेत की जानकारी दर्ज करें।',
    footer: 'भारतीय कृषि के बेहतर भविष्य का निर्माण।',
    schemesTitle: 'सरकारी कृषि योजनाएं',
    schemesText: 'केंद्र और महाराष्ट्र सरकार की कृषि योजनाओं की जानकारी पाएं।',
    central: 'केंद्र सरकार',
    maharashtra: 'महाराष्ट्र सरकार',
    benefits: 'लाभ',
    eligibility: 'पात्रता',
    official: 'आधिकारिक वेबसाइट',
    verify: 'आवेदन की स्थिति आधिकारिक पोर्टल पर जांचें',
    farmerAccount: 'किसान खाता',
    language: 'भाषा'
  },

  mr: {
    menu: 'मेन्यू',
    overview: 'मुख्यपृष्ठ',
    crops: 'माझी पिके',
    doctor: 'एआय पीक डॉक्टर',
    weather: 'हवामान',
    market: 'बाजारभाव',
    schemes: 'शासकीय योजना',
    help: 'मदत हवी आहे?',
    helpText: 'स्मार्ट शेतीची सुरुवात योग्य निर्णयांपासून होते.',
    logout: 'लॉग आउट',
    dashboard: 'डॅशबोर्ड',
    welcome: 'पुन्हा स्वागत आहे',
    welcomeText: 'AgriVeda सोबत शेतीचे व्यवस्थापन करा आणि योग्य निर्णय घ्या.',
    farmOverview: 'शेतीचा आढावा',
    overviewText: 'तुमच्या शेतीची माहिती एकाच ठिकाणी.',
    myCrops: 'माझी पिके',
    cropStart: 'तुमची पिके जोडण्यास सुरुवात करा',
    analysis: 'पीक विश्लेषण',
    reports: 'एआय अहवाल',
    weatherUpdates: 'हवामान अपडेट',
    connectWeather: 'हवामान सेवा लवकरच उपलब्ध होईल',
    marketInsights: 'बाजार माहिती',
    mandiData: 'बाजारभाव माहिती लवकरच उपलब्ध होईल',
    tools: 'स्मार्ट शेतीची साधने',
    toolsText: 'तुमच्या शेतीसाठी उपयुक्त साधने.',
    cropDescription: 'तुमच्या पिकांची आणि शेतीच्या कामांची नोंद ठेवा.',
    doctorDescription: 'पानांच्या फोटोवरून एआय आधारित रोग माहिती मिळवा.',
    weatherDescription: 'शेतीचे नियोजन करण्यासाठी हवामान पाहा.',
    marketDescription: 'पिकांचे भाव आणि बाजारातील बदल पाहा.',
    coming: 'लवकरच येत आहे',
    activity: 'अलीकडील कामे',
    emptyActivity: 'तुमच्या शेतीच्या नोंदी येथे दिसतील.',
    tip: 'शेतीचा सल्ला',
    tipTitle: 'शेतीच्या चांगल्या सवयी लावा.',
    tipText: 'योग्य निर्णयांसाठी पिके, सिंचन आणि शेताची नोंद ठेवा.',
    footer: 'भारतीय शेतीच्या उज्ज्वल भविष्याची निर्मिती.',
    schemesTitle: 'शासकीय कृषी योजना',
    schemesText: 'केंद्र आणि महाराष्ट्र सरकारच्या कृषी योजनांची माहिती मिळवा.',
    central: 'केंद्र सरकार',
    maharashtra: 'महाराष्ट्र शासन',
    benefits: 'फायदे',
    eligibility: 'पात्रता',
    official: 'अधिकृत वेबसाइट',
    verify: 'अर्जाची स्थिती अधिकृत पोर्टलवर तपासा',
    farmerAccount: 'शेतकरी खाते',
    language: 'भाषा'
  },

  gu: {
    menu: 'મેનુ',
    overview: 'મુખ્ય પૃષ્ઠ',
    crops: 'મારા પાક',
    doctor: 'એઆઈ પાક ડોક્ટર',
    weather: 'હવામાન',
    market: 'બજાર ભાવ',
    schemes: 'સરકારી યોજનાઓ',
    help: 'મદદ જોઈએ છે?',
    helpText: 'સ્માર્ટ ખેતીની શરૂઆત યોગ્ય નિર્ણયોથી થાય છે.',
    logout: 'લૉગઆઉટ',
    dashboard: 'ડેશબોર્ડ',
    welcome: 'ફરી સ્વાગત છે',
    welcomeText: 'AgriVeda સાથે તમારી ખેતીનું સંચાલન કરો અને વધુ સારા નિર્ણયો લો.',
    farmOverview: 'ખેતીની માહિતી',
    overviewText: 'તમારી ખેતીની માહિતી એક જ જગ્યાએ.',
    myCrops: 'મારા પાક',
    cropStart: 'તમારા પાક ઉમેરવાનું શરૂ કરો',
    analysis: 'પાક વિશ્લેષણ',
    reports: 'એઆઈ રિપોર્ટ',
    weatherUpdates: 'હવામાન અપડેટ',
    connectWeather: 'હવામાન સેવા ટૂંક સમયમાં',
    marketInsights: 'બજાર માહિતી',
    mandiData: 'બજાર માહિતી ટૂંક સમયમાં',
    tools: 'સ્માર્ટ ખેતી સાધનો',
    toolsText: 'તમારી ખેતી માટે ઉપયોગી સાધનો.',
    cropDescription: 'તમારા પાક અને ખેતીની પ્રવૃત્તિઓનો રેકોર્ડ રાખો.',
    doctorDescription: 'પાંદડાના ફોટાથી એઆઈ આધારિત રોગની માહિતી મેળવો.',
    weatherDescription: 'ખેતીનું આયોજન કરવા હવામાન જુઓ.',
    marketDescription: 'પાકના ભાવ અને બજારના વલણો જુઓ.',
    coming: 'ટૂંક સમયમાં',
    activity: 'તાજેતરની પ્રવૃત્તિ',
    emptyActivity: 'તમારી ખેતીની પ્રવૃત્તિ અહીં દેખાશે.',
    tip: 'ખેતીની સલાહ',
    tipTitle: 'ખેતીની સારી ટેવો બનાવો.',
    tipText: 'સારા નિર્ણયો માટે પાક, સિંચાઈ અને ખેતરની નોંધ રાખો.',
    footer: 'ભારતીય ખેતીના સ્માર્ટ ભવિષ્યનું નિર્માણ.',
    schemesTitle: 'સરકારી કૃષિ યોજનાઓ',
    schemesText: 'કેન્દ્ર અને મહારાષ્ટ્ર સરકારની કૃષિ યોજનાઓ જાણો.',
    central: 'કેન્દ્ર સરકાર',
    maharashtra: 'મહારાષ્ટ્ર સરકાર',
    benefits: 'લાભ',
    eligibility: 'પાત્રતા',
    official: 'સત્તાવાર વેબસાઇટ',
    verify: 'અરજીની સ્થિતિ સત્તાવાર પોર્ટલ પર તપાસો',
    farmerAccount: 'ખેડૂત ખાતું',
    language: 'ભાષા'
  },

  pa: {
    menu: 'ਮੀਨੂ',
    overview: 'ਮੁੱਖ ਪੰਨਾ',
    crops: 'ਮੇਰੀਆਂ ਫਸਲਾਂ',
    doctor: 'ਏਆਈ ਫਸਲ ਡਾਕਟਰ',
    weather: 'ਮੌਸਮ',
    market: 'ਮੰਡੀ ਭਾਅ',
    schemes: 'ਸਰਕਾਰੀ ਯੋਜਨਾਵਾਂ',
    help: 'ਮਦਦ ਚਾਹੀਦੀ ਹੈ?',
    helpText: 'ਸਮਾਰਟ ਖੇਤੀ ਦੀ ਸ਼ੁਰੂਆਤ ਸਹੀ ਫੈਸਲਿਆਂ ਨਾਲ ਹੁੰਦੀ ਹੈ।',
    logout: 'ਲੌਗ ਆਉਟ',
    dashboard: 'ਡੈਸ਼ਬੋਰਡ',
    welcome: 'ਵਾਪਸੀ ਤੇ ਜੀ ਆਇਆਂ ਨੂੰ',
    welcomeText: 'AgriVeda ਨਾਲ ਆਪਣੀ ਖੇਤੀ ਦਾ ਪ੍ਰਬੰਧ ਕਰੋ ਅਤੇ ਬਿਹਤਰ ਫੈਸਲੇ ਲਓ।',
    farmOverview: 'ਖੇਤੀ ਦੀ ਜਾਣਕਾਰੀ',
    overviewText: 'ਤੁਹਾਡੀ ਖੇਤੀ ਦੀ ਜਾਣਕਾਰੀ ਇੱਕ ਥਾਂ ਤੇ।',
    myCrops: 'ਮੇਰੀਆਂ ਫਸਲਾਂ',
    cropStart: 'ਆਪਣੀਆਂ ਫਸਲਾਂ ਜੋੜੋ',
    analysis: 'ਫਸਲ ਵਿਸ਼ਲੇਸ਼ਣ',
    reports: 'ਏਆਈ ਰਿਪੋਰਟਾਂ',
    weatherUpdates: 'ਮੌਸਮ ਅਪਡੇਟ',
    connectWeather: 'ਮੌਸਮ ਸੇਵਾ ਜਲਦੀ ਆਵੇਗੀ',
    marketInsights: 'ਮੰਡੀ ਜਾਣਕਾਰੀ',
    mandiData: 'ਮੰਡੀ ਜਾਣਕਾਰੀ ਜਲਦੀ ਆਵੇਗੀ',
    tools: 'ਸਮਾਰਟ ਖੇਤੀ ਦੇ ਸਾਧਨ',
    toolsText: 'ਤੁਹਾਡੀ ਖੇਤੀ ਲਈ ਲਾਭਦਾਇਕ ਸਾਧਨ।',
    cropDescription: 'ਆਪਣੀਆਂ ਫਸਲਾਂ ਅਤੇ ਖੇਤੀ ਦੇ ਕੰਮਾਂ ਦਾ ਰਿਕਾਰਡ ਰੱਖੋ।',
    doctorDescription: 'ਪੱਤਿਆਂ ਦੀਆਂ ਤਸਵੀਰਾਂ ਤੋਂ ਏਆਈ ਰਾਹੀਂ ਬਿਮਾਰੀ ਦੀ ਜਾਣਕਾਰੀ ਲਓ।',
    weatherDescription: 'ਖੇਤੀ ਦੀ ਯੋਜਨਾ ਲਈ ਮੌਸਮ ਵੇਖੋ।',
    marketDescription: 'ਫਸਲਾਂ ਦੇ ਭਾਅ ਅਤੇ ਮੰਡੀ ਦੇ ਰੁਝਾਨ ਵੇਖੋ।',
    coming: 'ਜਲਦੀ ਆ ਰਿਹਾ ਹੈ',
    activity: 'ਹਾਲੀਆ ਗਤੀਵਿਧੀਆਂ',
    emptyActivity: 'ਤੁਹਾਡੀਆਂ ਖੇਤੀ ਗਤੀਵਿਧੀਆਂ ਇੱਥੇ ਦਿਖਾਈ ਦੇਣਗੀਆਂ।',
    tip: 'ਖੇਤੀ ਸੁਝਾਅ',
    tipTitle: 'ਖੇਤੀ ਦੀਆਂ ਚੰਗੀਆਂ ਆਦਤਾਂ ਬਣਾਓ।',
    tipText: 'ਚੰਗੇ ਫੈਸਲਿਆਂ ਲਈ ਫਸਲਾਂ, ਸਿੰਚਾਈ ਅਤੇ ਖੇਤ ਦੀ ਜਾਣਕਾਰੀ ਲਿਖੋ।',
    footer: 'ਭਾਰਤੀ ਖੇਤੀ ਦੇ ਬਿਹਤਰ ਭਵਿੱਖ ਦਾ ਨਿਰਮਾਣ।',
    schemesTitle: 'ਸਰਕਾਰੀ ਖੇਤੀ ਯੋਜਨਾਵਾਂ',
    schemesText: 'ਕੇਂਦਰ ਅਤੇ ਮਹਾਰਾਸ਼ਟਰ ਸਰਕਾਰ ਦੀਆਂ ਖੇਤੀ ਯੋਜਨਾਵਾਂ ਜਾਣੋ।',
    central: 'ਕੇਂਦਰ ਸਰਕਾਰ',
    maharashtra: 'ਮਹਾਰਾਸ਼ਟਰ ਸਰਕਾਰ',
    benefits: 'ਲਾਭ',
    eligibility: 'ਯੋਗਤਾ',
    official: 'ਅਧਿਕਾਰਤ ਵੈੱਬਸਾਈਟ',
    verify: 'ਅਰਜ਼ੀ ਦੀ ਸਥਿਤੀ ਅਧਿਕਾਰਤ ਪੋਰਟਲ ਤੇ ਵੇਖੋ',
    farmerAccount: 'ਕਿਸਾਨ ਖਾਤਾ',
    language: 'ਭਾਸ਼ਾ'
  }
}

const schemes = [
  {
    name: 'PM-KISAN Samman Nidhi',
    government: 'central',
    description: 'Financial assistance of ₹6,000 per year to eligible farmer families.',
    link: 'https://pmkisan.gov.in/'
  },
  {
    name: 'Pradhan Mantri Fasal Bima Yojana',
    government: 'central',
    description: 'Crop insurance support against specified natural risks.',
    link: 'https://pmfby.gov.in/'
  },
  {
    name: 'Namo Shetkari Mahasanman Nidhi',
    government: 'maharashtra',
    description: 'Financial assistance scheme for eligible farmers in Maharashtra.',
    link: 'https://maharashtra.gov.in/'
  },
  {
    name: 'MahaDBT Farmer Schemes',
    government: 'maharashtra',
    description: 'Explore agricultural subsidies and farmer support schemes.',
    link: 'https://mahadbt.maharashtra.gov.in/'
  }
]

function Dashboard({ user, onLogout }) {
  const [language, setLanguage] = useState('en')
  const [activeSection, setActiveSection] = useState('overview')
  const [cropCount, setCropCount] = useState(0)

  useEffect(() => {
    async function fetchCropCount() {
      try {
        const token = sessionStorage.getItem('token')

        if (!token) {
          console.error('Login token not found')
          return
        }

        const response = await fetch('http://localhost:5000/api/crops', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })

        if (!response.ok) {
          throw new Error('Unable to fetch crop count')
        }

        const data = await response.json()

        const cropList = Array.isArray(data)
          ? data
          : (Array.isArray(data.crops) ? data.crops : [])

        setCropCount(cropList.length)
      } catch (error) {
        console.error('Dashboard Crop Count Error:', error)
      }
    }

    fetchCropCount()
  }, [])

  const t = translations[language]

  function navigateTo(section) {
    setActiveSection(section)

    document.getElementById(section)?.scrollIntoView({
      behavior: 'smooth'
    })
  }

  return (
    <div className="dashboard">

      <aside className="sidebar">

        <div className="dashboard-logo">
          <span>🌱</span>
          <div>
            <h2>AgriVeda</h2>
            <small>Smart Agriculture</small>
          </div>
        </div>

        <p className="sidebar-label">{t.menu}</p>

        <nav className="sidebar-nav">
          {[
            ['overview', '▦', t.overview],
            ['crops', '🌾', t.crops],
            ['ai-doctor', '🤖', t.doctor],
            ['weather', '🌦️', t.weather],
            ['market', '📊', t.market],
            ['government-schemes', '🏛️', t.schemes]
          ].map(([id, icon, label]) => (
            <button
              key={id}
              className={`nav-item ${activeSection === id ? 'active' : ''}`}
              onClick={() => navigateTo(id)}
            >
              <span>{icon}</span> {label}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">

          <div className="help-card">
            <span>💡</span>
            <h4>{t.help}</h4>
            <p>{t.helpText}</p>
          </div>

          <button className="logout-btn" onClick={onLogout}>
            <span>↪</span> {t.logout}
          </button>

        </div>
      </aside>

      <main className="dashboard-main">

        <header className="dashboard-header">

          <div>
            <p className="header-date">
              AGRIVEDA / {t.overview.toUpperCase()}
            </p>
            <h2>{t.dashboard}</h2>
          </div>

          <div className="header-actions">

            <label className="language-picker">
              <span>🌐</span>

              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                aria-label={t.language}
              >
                <option value="en">English</option>
                <option value="hi">हिंदी</option>
                <option value="mr">मराठी</option>
                <option value="gu">ગુજરાતી</option>
                <option value="pa">ਪੰਜਾਬੀ</option>
              </select>
            </label>

            <div className="profile-area">
              <div className="profile-avatar">
                {user?.full_name?.charAt(0)?.toUpperCase() || 'U'}
              </div>

              <div>
                <strong>{user?.full_name || 'Farmer'}</strong>
                <small>{t.farmerAccount}</small>
              </div>
            </div>

          </div>
        </header>

        <section className="welcome-banner" id="overview">

          <div>
            <span className="welcome-tag">
              🌿 YOUR SMART FARMING SPACE
            </span>

            <h1>
              {t.welcome}, {user?.full_name || 'Farmer'}!
            </h1>

            <p>{t.welcomeText}</p>
          </div>

          <div className="welcome-illustration">🌱</div>

        </section>

        <section className="overview-section">

          <div className="section-title">
            <div>
              <h3>{t.farmOverview}</h3>
              <p>{t.overviewText}</p>
            </div>
          </div>

          <div className="stats-grid">

            <div className="stat-card">
              <div className="stat-icon green">🌾</div>
              <p>{t.myCrops}</p>
              <h2>{cropCount}</h2>
              <small>{t.cropStart}</small>
            </div>

            <div className="stat-card">
              <div className="stat-icon orange">🤖</div>
              <p>{t.analysis}</p>
              <h2>0</h2>
              <small>{t.reports}</small>
            </div>

            <div className="stat-card">
              <div className="stat-icon blue">🌦️</div>
              <p>{t.weatherUpdates}</p>
              <h2>--</h2>
              <small>{t.connectWeather}</small>
            </div>

            <div className="stat-card">
              <div className="stat-icon purple">📊</div>
              <p>{t.marketInsights}</p>
              <h2>--</h2>
              <small>{t.mandiData}</small>
            </div>

          </div>
        </section>

        <MyCrops />

        {/* AI Crop Doctor module */}
        <section id="ai-doctor">
          <AICropDoctor />
        </section>

        <section className="tools-section">

          <div className="section-title">
            <div>
              <h3>{t.tools}</h3>
              <p>{t.toolsText}</p>
            </div>
          </div>

          <div className="tools-grid">

            <article className="tool-card" id="weather">
              <div className="tool-icon">🌦️</div>
              <h3>{t.weatherUpdates}</h3>
              <p>{t.weatherDescription}</p>
              <span className="coming-soon">{t.coming}</span>
            </article>

            <article className="tool-card" id="market">
              <div className="tool-icon">📈</div>
              <h3>{t.marketInsights}</h3>
              <p>{t.marketDescription}</p>
              <span className="coming-soon">{t.coming}</span>
            </article>

          </div>
        </section>

        <section
          className="schemes-section"
          id="government-schemes"
        >

          <div className="section-title">
            <div>
              <h3>🏛️ {t.schemesTitle}</h3>
              <p>{t.schemesText}</p>
            </div>
          </div>

          <div className="schemes-grid">

            {schemes.map((scheme) => (
              <article className="scheme-card" key={scheme.name}>

                <span className="scheme-category">
                  {scheme.government === 'central'
                    ? t.central
                    : t.maharashtra}
                </span>

                <h3>{scheme.name}</h3>

                <p>{scheme.description}</p>

                <small>{t.verify}</small>

                <a
                  href={scheme.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.official} ↗
                </a>

              </article>
            ))}

          </div>
        </section>

        <section className="bottom-grid">

          <div className="activity-card">
            <h3>{t.activity}</h3>

            <p className="empty-state">
              <span>📝</span>
              {t.emptyActivity}
            </p>
          </div>

          <div className="tip-card">
            <span>💡 {t.tip}</span>
            <h3>{t.tipTitle}</h3>
            <p>{t.tipText}</p>
          </div>

        </section>

        <footer className="dashboard-footer">
          © 2026 AgriVeda · {t.footer}
        </footer>

      </main>
    </div>
  )
}

export default Dashboard
