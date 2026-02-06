
export type Language = 'de' | 'en';

export interface Translation {
  // Nav
  nav_home: string;
  nav_courses: string;
  nav_exams: string;
  nav_about: string;
  nav_contact: string;
  nav_portal: string;

  // Home Page
  hero_title: string;
  hero_subtitle: string;
  hero_cta: string;
  about_summary_title: string;
  about_summary_text: string;
  intercultural_title: string;
  intercultural_text: string;
  intercultural_political: string;
  intercultural_political_desc: string;
  intercultural_culture: string;
  intercultural_culture_desc: string;
  courses_spotlight_title: string;
  courses_spotlight_subtitle: string;
  courses_spotlight_cta: string;
  telc_spotlight_badge: string;
  telc_spotlight_title: string;
  telc_spotlight_text: string;
  telc_spotlight_cta_dates: string;
  testimonials_title: string;
  cta_banner_title: string;
  cta_banner_subtitle: string;

  // Courses Page
  courses_page_title: string;
  courses_page_intro: string;
  course_levels_title: string;
  course_levels_desc: string;
  intensive_title: string;
  intensive_desc: string;
  evening_title: string;
  evening_desc: string;
  online_title: string;
  online_desc: string;
  corporate_title: string;
  corporate_desc: string;

  // Exams Page
  exams_page_title: string;
  exams_page_intro: string;
  telc_c1_title: string;
  telc_c1_desc: string;
  telc_b2_title: string;
  telc_b2_desc: string;
  exam_prep_title: string;
  exam_prep_desc: string;

  // About Page
  about_page_title: string;
  about_page_text_1: string;
  about_page_text_2: string;
  about_page_text_3: string;
  mission_title: string;
  mission_text: string;

  // Contact Page
  contact_page_title: string;
  contact_page_intro: string;
  contact_name: string;
  contact_email: string;
  contact_subject: string;
  contact_message: string;
  contact_send: string;
  location_title: string;
  opening_hours_title: string;
  opening_hours_text: string;

  // Footer
  footer_address: string;
  footer_links: string;
  footer_tagline: string;
}
