export const locales = ['vi', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'vi';

export const dictionaries = {
  vi: {
    nav: {
      home: 'Trang chủ',
      about: 'Về SmartOSC',
      products: 'Sản phẩm Zoho',
      agenda: 'Chương trình',
      registration: 'Tư vấn',
      practicalInfo: 'Thông tin',
      gallery: 'Gallery',
    },
    hero: {
      eyebrow: 'Hội nghị người dùng Zoho thường niên',
      title: 'Zoholics Vietnam 2026',
      date: '24 tháng 4, 2026 · 09:00 – 18:00',
      venue: 'Pan Pacific Hanoi, Hà Nội, Việt Nam',
      cta: 'Đăng ký tư vấn',
      secondaryCta: 'Xem chương trình',
    },
    countdown: {
      label: 'Sự kiện bắt đầu sau',
      days: 'Ngày',
      hours: 'Giờ',
      minutes: 'Phút',
      seconds: 'Giây',
    },
    pages: {
      home: {
        introTitle: 'Cùng SmartOSC kiến tạo tương lai doanh nghiệp với Zoho',
        intro:
          'Tham gia cùng cộng đồng người dùng Zoho lớn nhất Việt Nam. Cập nhật sản phẩm mới, workshop chuyên sâu và kết nối với các chuyên gia.',
        highlights: [
          { title: 'Keynote', body: 'Chiến lược và định hướng sản phẩm mới nhất từ Zoho.' },
          { title: 'Workshops', body: 'Hands-on với các chuyên gia được chứng nhận của SmartOSC.' },
          { title: 'Networking', body: 'Kết nối với lãnh đạo doanh nghiệp và đối tác Zoho.' },
        ],
      },
      about: {
        title: 'Về SmartOSC',
        intro:
          'SmartOSC là đối tác chính thức của Zoho tại Việt Nam, đồng hành cùng hàng trăm doanh nghiệp trong hành trình chuyển đổi số.',
        body: 'Placeholder nội dung chi tiết. Tham khảo REQUIREMENT.md §2.2 cho toàn bộ phạm vi nội dung.',
      },
      products: {
        title: 'Sản phẩm Zoho',
        intro:
          'Khám phá hệ sinh thái Zoho với 40+ ứng dụng trải dài từ Sales, Finance, HR cho đến BI.',
        categories: [
          'Sales & Marketing',
          'Finance & Operations',
          'Human Resources',
          'Collaboration',
          'Customer Support',
          'Business Intelligence',
        ],
      },
      agenda: {
        title: 'Chương trình sự kiện',
        intro: 'Lịch trình chi tiết cho ngày 24/04/2026 tại Pan Pacific Hanoi.',
      },
      registration: {
        title: 'Đăng ký tư vấn',
        intro:
          'Để lại thông tin để nhận tư vấn miễn phí từ chuyên gia SmartOSC về giải pháp Zoho phù hợp với doanh nghiệp của bạn. Chúng tôi sẽ liên hệ trong vòng 24 giờ.',
      },
      practicalInfo: {
        title: 'Thông tin thực tế',
        intro: 'Mọi thứ bạn cần biết về địa điểm, di chuyển và lưu trú.',
      },
      gallery: {
        title: 'Gallery',
        intro: 'Khoảnh khắc từ các sự kiện Zoholics trước đây.',
      },
    },
    footer: {
      brandName: 'SmartOSC',
      tagline: 'Đối tác chính thức của Zoho tại Việt Nam',
      description:
        'SmartOSC đồng hành cùng hàng trăm doanh nghiệp Việt Nam trong hành trình triển khai và khai thác hệ sinh thái Zoho.',
      eventHeading: 'Sự kiện',
      connectHeading: 'Kết nối',
      hashtag: '#ZoholicsVietnam2026',
      rights: '© 2026 SmartOSC. All rights reserved.',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About SmartOSC',
      products: 'Zoho Products',
      agenda: 'Agenda',
      registration: 'Consultation',
      practicalInfo: 'Info',
      gallery: 'Gallery',
    },
    hero: {
      eyebrow: 'The annual Zoho user conference',
      title: 'Zoholics Vietnam 2026',
      date: 'April 24, 2026 · 09:00 – 18:00',
      venue: 'Pan Pacific Hanoi, Vietnam',
      cta: 'Request Consultation',
      secondaryCta: 'View Agenda',
    },
    countdown: {
      label: 'Event starts in',
      days: 'Days',
      hours: 'Hours',
      minutes: 'Minutes',
      seconds: 'Seconds',
    },
    pages: {
      home: {
        introTitle: 'Shape the future of business with SmartOSC and Zoho',
        intro:
          "Join Vietnam's largest Zoho user community. Latest product updates, deep-dive workshops, and networking with experts.",
        highlights: [
          { title: 'Keynote', body: "Latest product strategy and direction from Zoho." },
          { title: 'Workshops', body: 'Hands-on sessions with certified SmartOSC experts.' },
          { title: 'Networking', body: 'Connect with business leaders and Zoho partners.' },
        ],
      },
      about: {
        title: 'About SmartOSC',
        intro:
          'SmartOSC is the official Zoho partner in Vietnam, trusted by hundreds of businesses on their digital transformation journey.',
        body: 'We lead the digital transformatio SmartOSC has launched over 1000+ eCommerce websites with more than 100 partners worldwide since our humble beginnings. What began with only 3 team members is now a multi-national organization with 1000+ employees. We have earned some of the highest awards from our world-class enterprise services.',
      },
      products: {
        title: 'Zoho Products',
        intro:
          'Explore the full Zoho ecosystem — 40+ applications spanning Sales, Finance, HR, and BI.',
        categories: [
          'Sales & Marketing',
          'Finance & Operations',
          'Human Resources',
          'Collaboration',
          'Customer Support',
          'Business Intelligence',
        ],
      },
      agenda: {
        title: 'Event Agenda',
        intro: 'Detailed schedule for April 24, 2026 at Pan Pacific Hanoi.',
      },
      registration: {
        title: 'Request a Consultation',
        intro:
          'Leave your details to get a free consultation from SmartOSC experts on the right Zoho solution for your business. We will reach out within 24 hours.',
      },
      practicalInfo: {
        title: 'Practical Information',
        intro: 'Everything you need to know about venue, travel, and accommodation.',
      },
      gallery: {
        title: 'Gallery',
        intro: 'Moments from previous Zoholics events.',
      },
    },
    footer: {
      brandName: 'SmartOSC',
      tagline: 'Official Zoho Partner in Vietnam',
      description:
        'SmartOSC helps hundreds of Vietnamese businesses implement and get the most out of the Zoho ecosystem.',
      eventHeading: 'Event',
      connectHeading: 'Connect',
      hashtag: '#ZoholicsVietnam2026',
      rights: '© 2026 SmartOSC. All rights reserved.',
    },
  },
} as const;

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}
