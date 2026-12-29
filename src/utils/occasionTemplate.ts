import { CanvasTextElement, EmployeeData, Template } from '../types';

// Occasion (greeting card) templates only carry the employee's name in English and Arabic
export function isOccasionTemplate(template: Template): boolean {
  return template.category === 'celebrations';
}

const hasArabic = (text: string) => /[\u0600-\u06FF]/.test(text);

// Until the employee fills these in, reuse the name they already typed for other templates
export function getOccasionNames(data: EmployeeData): { nameEn: string; nameAr: string } {
  const fullName = data.fullName || '';
  return {
    nameEn: data.nameEn ?? (hasArabic(fullName) ? '' : fullName),
    nameAr: data.nameAr ?? (hasArabic(fullName) ? fullName : ''),
  };
}

export function buildOccasionElements(template: Template, data: EmployeeData): CanvasTextElement[] {
  const { nameEn, nameAr } = getOccasionNames(data);
  const shared = {
    fontSize: template.defaultFontSize,
    fontWeight: '700' as const,
    color: template.defaultColor,
    alignment: template.defaultAlignment,
    lineHeight: 1.2,
    hasShadow: template.theme === 'dark',
    isVisible: true,
  };

  return [
    {
      ...shared,
      id: 'name-en',
      text: nameEn,
      fontFamily: 'Plus Jakarta Sans',
      xPercent: template.defaultNameX,
      yPercent: template.defaultNameY,
      letterSpacing: 0.5,
      labelEn: 'English Name',
      labelAr: 'الاسم بالإنجليزية',
    },
    {
      ...shared,
      id: 'name-ar',
      text: nameAr,
      fontFamily: 'Cairo',
      xPercent: template.defaultRoleX || template.defaultNameX,
      yPercent: template.defaultRoleY || template.defaultNameY + 8,
      letterSpacing: 0,
      labelEn: 'Arabic Name',
      labelAr: 'الاسم بالعربية',
    },
  ];
}
