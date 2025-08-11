import React from 'react';
import { CompanyFormData } from '../../types';
import { Building, Mail, Phone, MapPin, User, Tag, Shield } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

interface ReviewSubmitProps {
  data: CompanyFormData;
}

export const ReviewSubmit: React.FC<ReviewSubmitProps> = ({ data }) => {
  const { t } = useLanguage();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('steps.review.heading')}</h2>
        <p className="text-gray-600">{t('steps.review.description')}</p>
      </div>

      <div className="space-y-6">
        {/* Basic Information */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <Building className="h-5 w-5 text-blue-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">{t('steps.review.sections.basic')}</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-700">{t('steps.basic.companyName')}:</span>
              <p className="text-gray-900">{data.companyName}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">{t('steps.basic.cuit')}:</span>
              <p className="text-gray-900">{data.cuit}</p>
            </div>
            <div className="md:col-span-2">
              <span className="font-medium text-gray-700">{t('steps.basic.legalName')}:</span>
              <p className="text-gray-900">{data.legalName}</p>
            </div>
            {data.website && (
              <div className="md:col-span-2">
                <span className="font-medium text-gray-700">{t('steps.basic.website')}:</span>
                <p className="text-gray-900">{data.website}</p>
              </div>
            )}
          </div>
        </div>

        {/* Contact Details */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <Mail className="h-5 w-5 text-blue-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">{t('steps.review.sections.contact')}</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-700">{t('steps.contact.businessEmail')}:</span>
              <p className="text-gray-900">{data.businessEmail}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">{t('steps.contact.phoneNumber')}:</span>
              <p className="text-gray-900">{data.phoneNumber}</p>
            </div>
            <div className="md:col-span-2">
              <span className="font-medium text-gray-700">{t('steps.contact.address')}:</span>
              <p className="text-gray-900">
                {data.address}, {data.city}, {data.state} {data.postalCode}, {data.country}
              </p>
            </div>
          </div>
        </div>

        {/* Company Representative */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <User className="h-5 w-5 text-blue-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">{t('steps.review.sections.representative')}</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-700">{t('steps.representative.name')}:</span>
              <p className="text-gray-900">{data.representativeName}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">{t('steps.representative.position')}:</span>
              <p className="text-gray-900">{data.representativePosition}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">{t('steps.representative.dni')}:</span>
              <p className="text-gray-900">{data.representativeId}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">{t('steps.representative.email')}:</span>
              <p className="text-gray-900">{data.representativeEmail}</p>
            </div>
            <div className="md:col-span-2">
              <span className="font-medium text-gray-700">{t('steps.representative.phone')}:</span>
              <p className="text-gray-900">{data.representativePhone}</p>
            </div>
          </div>
        </div>

        {/* Business Classification */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <Tag className="h-5 w-5 text-blue-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">{t('steps.review.sections.classification')}</h3>
          </div>
          <div className="space-y-4 text-sm">
            <div>
              <span className="font-medium text-gray-700">{t('steps.classification.categories')}:</span>
              <div className="flex flex-wrap gap-2 mt-1">
                {data.businessCategory.map((category) => (
                  <span
                    key={category}
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                  >
                    {category}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <span className="font-medium text-gray-700">{t('steps.classification.industries')}:</span>
              <div className="flex flex-wrap gap-2 mt-1">
                {data.businessIndustry.map((industry) => (
                  <span
                    key={industry}
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800"
                  >
                    {industry}
                  </span>
                ))}
              </div>
            </div>
            {data.keywords.length > 0 && (
              <div>
                <span className="font-medium text-gray-700">{t('steps.classification.keywords')}:</span>
                <div className="flex flex-wrap gap-2 mt-1">
                  {data.keywords.map((keyword) => (
                    <span
                      key={keyword}
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            )}
            <div>
              <span className="font-medium text-gray-700">{t('steps.classification.description_field')}:</span>
              <p className="text-gray-900 mt-1">{data.description}</p>
            </div>
          </div>
        </div>

        {/* Security Confirmation */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <Shield className="h-5 w-5 text-blue-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">{t('steps.review.sections.security')}</h3>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex items-center">
              <svg className="h-4 w-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-gray-700">{t('steps.security.passwordSet')}</span>
            </div>
            <div className="flex items-center">
              <svg className="h-4 w-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-gray-700">{t('steps.security.termsAccepted')}</span>
            </div>
            <div className="flex items-center">
              <svg className="h-4 w-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-gray-700">{t('steps.security.privacyAccepted')}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {t('steps.review.readyToSubmit')}
        </h3>
        <p className="text-gray-700">
          {t('steps.review.readyToSubmitText')}
        </p>
      </div>
    </div>
  );
};