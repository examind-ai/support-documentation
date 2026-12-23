import type { StarlightUserConfig } from '@astrojs/starlight/types';

// Pages appear in this order. A page left out keeps its URL but has no sidebar entry.
export const sidebar: NonNullable<StarlightUserConfig['sidebar']> = [
  'index',
  {
    label: 'EXAMIND Platform',
    items: [
      'examind-platform/examind-platform',
      {
        label: 'Get Started',
        collapsed: true,
        items: [
          { label: 'Overview', slug: 'examind-platform/get-started' },
          {
            label: 'Standalone Use',
            collapsed: true,
            items: [
              { label: 'Overview', slug: 'examind-platform/get-started/standalone-use' },
              'examind-platform/get-started/standalone-use/sign-in',
              'examind-platform/get-started/standalone-use/course-management',
              'examind-platform/get-started/standalone-use/roster-management',
              'examind-platform/get-started/standalone-use/grade-management',
            ],
          },
          {
            label: 'LMS Integrated',
            collapsed: true,
            items: [
              { label: 'Overview', slug: 'examind-platform/get-started/lms-integrated' },
              {
                label: 'Assessment Deeplink',
                collapsed: true,
                items: [
                  { label: 'Overview', slug: 'examind-platform/get-started/lms-integrated/assessment-deeplink' },
                  'examind-platform/get-started/lms-integrated/assessment-deeplink/blackboard',
                  'examind-platform/get-started/lms-integrated/assessment-deeplink/brightspace',
                  'examind-platform/get-started/lms-integrated/assessment-deeplink/canvas',
                  'examind-platform/get-started/lms-integrated/assessment-deeplink/moodle',
                ],
              },
              'examind-platform/get-started/lms-integrated/availability-dates',
              'examind-platform/get-started/lms-integrated/post-grades',
              'examind-platform/get-started/lms-integrated/invite-instructors',
              'examind-platform/get-started/lms-integrated/roster-sync',
            ],
          },
          'examind-platform/get-started/light-and-dark-mode',
          'examind-platform/get-started/information-for-students',
        ],
      },
      {
        label: 'Build',
        collapsed: true,
        items: [
          { label: 'Overview', slug: 'examind-platform/build' },
          {
            label: 'Question Bank',
            collapsed: true,
            items: [
              { label: 'Overview', slug: 'examind-platform/build/question-bank' },
              'examind-platform/build/question-bank/import',
              'examind-platform/build/question-bank/share-questions',
              'examind-platform/build/question-bank/question-pools',
            ],
          },
          {
            label: 'Question Builder',
            collapsed: true,
            items: [
              { label: 'Overview', slug: 'examind-platform/build/question-builder' },
              'examind-platform/build/question-builder/builder-overview',
              {
                label: 'Question Types',
                collapsed: true,
                items: [
                  { label: 'Overview', slug: 'examind-platform/build/question-builder/question-types' },
                  'examind-platform/build/question-builder/question-types/multiple-choice',
                  'examind-platform/build/question-builder/question-types/multiple-answer',
                  'examind-platform/build/question-builder/question-types/matching',
                  'examind-platform/build/question-builder/question-types/journal-entry',
                  'examind-platform/build/question-builder/question-types/fill-in-the-blank',
                  'examind-platform/build/question-builder/question-types/short-answer',
                  'examind-platform/build/question-builder/question-types/financial-statement',
                  'examind-platform/build/question-builder/question-types/excel-workbook',
                ],
              },
              {
                label: 'Dynamic Questions',
                collapsed: true,
                items: [
                  { label: 'Overview', slug: 'examind-platform/build/question-builder/dynamic-questions' },
                  'examind-platform/build/question-builder/dynamic-questions/dynamic-overview',
                  {
                    label: 'Dynamic Engine',
                    collapsed: true,
                    items: [
                      { label: 'Overview', slug: 'examind-platform/build/question-builder/dynamic-questions/dynamic-engine' },
                      'examind-platform/build/question-builder/dynamic-questions/dynamic-engine/variables',
                      'examind-platform/build/question-builder/dynamic-questions/dynamic-engine/math',
                      'examind-platform/build/question-builder/dynamic-questions/dynamic-engine/text',
                      'examind-platform/build/question-builder/dynamic-questions/dynamic-engine/lists',
                      'examind-platform/build/question-builder/dynamic-questions/dynamic-engine/excel',
                      'examind-platform/build/question-builder/dynamic-questions/dynamic-engine/logic',
                      'examind-platform/build/question-builder/dynamic-questions/dynamic-engine/loops',
                      'examind-platform/build/question-builder/dynamic-questions/dynamic-engine/functions',
                      'examind-platform/build/question-builder/dynamic-questions/dynamic-engine/the-backpack',
                    ],
                  },
                ],
              },
            ],
          },
          {
            label: 'Assessments',
            collapsed: true,
            items: [
              { label: 'Overview', slug: 'examind-platform/build/assessments' },
              {
                label: 'Assessment Builder',
                collapsed: true,
                items: [
                  'examind-platform/build/assessments/assessment-types',
                  'examind-platform/build/assessments/assessment-types/exams-quizzes-practice',
                  'examind-platform/build/assessments/assessment-types/essay-assessments',
                  'examind-platform/build/assessments/assessment-types/simulation-assessments',
                  'examind-platform/build/assessments/assessment-types/file-upload-assessments',
                  'examind-platform/build/assessments/assessment-types/excel-assessments',
                ],
              },
              'examind-platform/build/assessments/share-assessments',
              'examind-platform/build/assessments/copying-between-courses',
            ],
          },
        ],
      },
      {
        label: 'Deliver',
        collapsed: true,
        items: [
          { label: 'Overview', slug: 'examind-platform/deliver' },
          'examind-platform/deliver/try-an-assessment',
          'examind-platform/deliver/schedule',
          'examind-platform/deliver/live-view',
          'examind-platform/deliver/offline-behavior',
          'examind-platform/deliver/student-tools',
          'examind-platform/deliver/tactical-deterrents',
          {
            label: 'Excel Assignments',
            collapsed: true,
            items: [
              { label: 'Overview', slug: 'examind-platform/deliver/excel-assignments' },
              'examind-platform/deliver/excel-assignments/installation',
              'examind-platform/deliver/excel-assignments/troubleshooting',
            ],
          },
        ],
      },
      {
        label: 'Grade',
        collapsed: true,
        items: [
          { label: 'Overview', slug: 'examind-platform/grade' },
          'examind-platform/grade/results',
          'examind-platform/grade/grading-adjustment',
          'examind-platform/grade/self-review',
        ],
      },
    ],
  },
  {
    label: 'Feedback Machines',
    items: [
      {
        label: 'Get Started',
        collapsed: true,
        items: [
          'feedback-machines/get-started',
          'feedback-machines/get-started/using-canvas',
          'feedback-machines/get-started/without-canvas',
          'feedback-machines/get-started/feedback-on-examind-assessments',
        ],
      },
      {
        label: 'Build a Feedback Machine',
        collapsed: true,
        items: [
          'feedback-machines/build-a-feedback-machine',
          'feedback-machines/build-a-feedback-machine/modifying-a-feedback-machine',
          'feedback-machines/build-a-feedback-machine/how-scoring-works',
          'feedback-machines/build-a-feedback-machine/content-dependencies',
          'feedback-machines/build-a-feedback-machine/what-a-feedback-machine-can-see',
        ],
      },
      {
        label: 'Use a Feedback Machine',
        collapsed: true,
        items: [
          'feedback-machines/use',
          'feedback-machines/use/what-students-see',
        ],
      },
      {
        label: 'Review, Adjust & Approve Results',
        collapsed: true,
        items: [
          'feedback-machines/review-adjust-and-approve',
          'feedback-machines/review-adjust-and-approve/human-in-the-loop',
          'feedback-machines/review-adjust-and-approve/human-on-the-loop',
        ],
      },
      'feedback-machines/bulk-grading-assist',
    ],
  },
  {
    label: 'Our Approach',
    items: [
      'our-approach/our-approach',
      'our-approach/why-iterative-feedback-works',
      'our-approach/cheating-modes',
      'our-approach/online-proctoring',
    ],
  },
  {
    label: 'IT Administration',
    items: [
      'it-administration/it-administration',
      'it-administration/lms-compatibility-matrix',
      {
        label: 'LMS Integrations',
        collapsed: true,
        items: [
          { label: 'Overview', slug: 'it-administration/lms-integrations' },
          'it-administration/lms-integrations/blackboard',
          'it-administration/lms-integrations/brightspace',
          {
            label: 'Canvas',
            collapsed: true,
            items: [
              'it-administration/lms-integrations/canvas',
              'it-administration/lms-integrations/canvas/canvas-custom-fields',
            ],
          },
          'it-administration/lms-integrations/moodle',
          'it-administration/lms-integrations/feedback-machines-canvas-setup',
        ],
      },
      {
        label: 'Proctoring Integrations',
        collapsed: true,
        items: [
          { label: 'Overview', slug: 'it-administration/proctoring-integrations' },
          'it-administration/proctoring-integrations/honorlock-integration',
          'it-administration/proctoring-integrations/proctorio-integration',
        ],
      },
      'it-administration/excel-integration',
      'it-administration/hecvat-documentation',
      'it-administration/it-support',
    ],
  },
];
