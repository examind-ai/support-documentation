import type { StarlightUserConfig } from '@astrojs/starlight/types';

// Pages appear in this order. A page left out keeps its URL but has no sidebar entry.
export const sidebar: NonNullable<StarlightUserConfig['sidebar']> = [
  'v1',
  {
    label: 'EXAMIND Platform',
    items: [
      'v1/examind-platform/examind-platform',
      {
        label: 'Get Started',
        collapsed: true,
        items: [
          { label: 'Overview', slug: 'v1/examind-platform/get-started' },
          {
            label: 'Standalone Use',
            collapsed: true,
            items: [
              { label: 'Overview', slug: 'v1/examind-platform/get-started/standalone-use' },
              'v1/examind-platform/get-started/standalone-use/sign-in',
              'v1/examind-platform/get-started/standalone-use/course-management',
              'v1/examind-platform/get-started/standalone-use/roster-management',
              'v1/examind-platform/get-started/standalone-use/grade-management',
            ],
          },
          {
            label: 'LMS Integrated',
            collapsed: true,
            items: [
              { label: 'Overview', slug: 'v1/examind-platform/get-started/lms-integrated' },
              {
                label: 'Assessment Deeplink',
                collapsed: true,
                items: [
                  { label: 'Overview', slug: 'v1/examind-platform/get-started/lms-integrated/assessment-deeplink' },
                  'v1/examind-platform/get-started/lms-integrated/assessment-deeplink/blackboard',
                  'v1/examind-platform/get-started/lms-integrated/assessment-deeplink/brightspace',
                  'v1/examind-platform/get-started/lms-integrated/assessment-deeplink/canvas',
                  'v1/examind-platform/get-started/lms-integrated/assessment-deeplink/moodle',
                ],
              },
              'v1/examind-platform/get-started/lms-integrated/availability-dates',
              'v1/examind-platform/get-started/lms-integrated/post-grades',
              'v1/examind-platform/get-started/lms-integrated/invite-instructors',
              'v1/examind-platform/get-started/lms-integrated/roster-sync',
            ],
          },
          'v1/examind-platform/get-started/light-and-dark-mode',
          'v1/examind-platform/get-started/information-for-students',
        ],
      },
      {
        label: 'Build',
        collapsed: true,
        items: [
          { label: 'Overview', slug: 'v1/examind-platform/build' },
          {
            label: 'Question Bank',
            collapsed: true,
            items: [
              { label: 'Overview', slug: 'v1/examind-platform/build/question-bank' },
              'v1/examind-platform/build/question-bank/import',
              'v1/examind-platform/build/question-bank/share-questions',
              'v1/examind-platform/build/question-bank/question-pools',
            ],
          },
          {
            label: 'Question Builder',
            collapsed: true,
            items: [
              { label: 'Overview', slug: 'v1/examind-platform/build/question-builder' },
              'v1/examind-platform/build/question-builder/builder-overview',
              {
                label: 'Question Types',
                collapsed: true,
                items: [
                  { label: 'Overview', slug: 'v1/examind-platform/build/question-builder/question-types' },
                  'v1/examind-platform/build/question-builder/question-types/multiple-choice',
                  'v1/examind-platform/build/question-builder/question-types/multiple-answer',
                  'v1/examind-platform/build/question-builder/question-types/matching',
                  'v1/examind-platform/build/question-builder/question-types/journal-entry',
                  'v1/examind-platform/build/question-builder/question-types/fill-in-the-blank',
                  'v1/examind-platform/build/question-builder/question-types/short-answer',
                  'v1/examind-platform/build/question-builder/question-types/financial-statement',
                  'v1/examind-platform/build/question-builder/question-types/excel-workbook',
                ],
              },
              {
                label: 'Dynamic Questions',
                collapsed: true,
                items: [
                  { label: 'Overview', slug: 'v1/examind-platform/build/question-builder/dynamic-questions' },
                  'v1/examind-platform/build/question-builder/dynamic-questions/dynamic-overview',
                  {
                    label: 'Dynamic Engine',
                    collapsed: true,
                    items: [
                      { label: 'Overview', slug: 'v1/examind-platform/build/question-builder/dynamic-questions/dynamic-engine' },
                      'v1/examind-platform/build/question-builder/dynamic-questions/dynamic-engine/variables',
                      'v1/examind-platform/build/question-builder/dynamic-questions/dynamic-engine/math',
                      'v1/examind-platform/build/question-builder/dynamic-questions/dynamic-engine/text',
                      'v1/examind-platform/build/question-builder/dynamic-questions/dynamic-engine/lists',
                      'v1/examind-platform/build/question-builder/dynamic-questions/dynamic-engine/excel',
                      'v1/examind-platform/build/question-builder/dynamic-questions/dynamic-engine/logic',
                      'v1/examind-platform/build/question-builder/dynamic-questions/dynamic-engine/loops',
                      'v1/examind-platform/build/question-builder/dynamic-questions/dynamic-engine/functions',
                      'v1/examind-platform/build/question-builder/dynamic-questions/dynamic-engine/the-backpack',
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
              { label: 'Overview', slug: 'v1/examind-platform/build/assessments' },
              {
                label: 'Assessment Builder',
                collapsed: true,
                items: [
                  'v1/examind-platform/build/assessments/assessment-types',
                  'v1/examind-platform/build/assessments/assessment-types/exams-quizzes-practice',
                  'v1/examind-platform/build/assessments/assessment-types/essay-assessments',
                  'v1/examind-platform/build/assessments/assessment-types/simulation-assessments',
                  'v1/examind-platform/build/assessments/assessment-types/file-upload-assessments',
                  'v1/examind-platform/build/assessments/assessment-types/excel-assessments',
                ],
              },
              'v1/examind-platform/build/assessments/share-assessments',
              'v1/examind-platform/build/assessments/copying-between-courses',
            ],
          },
        ],
      },
      {
        label: 'Deliver',
        collapsed: true,
        items: [
          { label: 'Overview', slug: 'v1/examind-platform/deliver' },
          'v1/examind-platform/deliver/try-an-assessment',
          'v1/examind-platform/deliver/schedule',
          'v1/examind-platform/deliver/live-view',
          'v1/examind-platform/deliver/offline-behavior',
          'v1/examind-platform/deliver/student-tools',
          'v1/examind-platform/deliver/tactical-deterrents',
          {
            label: 'Excel Assignments',
            collapsed: true,
            items: [
              { label: 'Overview', slug: 'v1/examind-platform/deliver/excel-assignments' },
              'v1/examind-platform/deliver/excel-assignments/installation',
              'v1/examind-platform/deliver/excel-assignments/troubleshooting',
            ],
          },
        ],
      },
      {
        label: 'Grade',
        collapsed: true,
        items: [
          { label: 'Overview', slug: 'v1/examind-platform/grade' },
          'v1/examind-platform/grade/results',
          'v1/examind-platform/grade/grading-adjustment',
          'v1/examind-platform/grade/self-review',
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
          'v1/feedback-machines/get-started',
          'v1/feedback-machines/get-started/using-canvas',
          'v1/feedback-machines/get-started/without-canvas',
          'v1/feedback-machines/get-started/feedback-on-examind-assessments',
        ],
      },
      {
        label: 'Build a Feedback Machine',
        collapsed: true,
        items: [
          'v1/feedback-machines/build-a-feedback-machine',
          'v1/feedback-machines/build-a-feedback-machine/modifying-a-feedback-machine',
          'v1/feedback-machines/build-a-feedback-machine/how-scoring-works',
          'v1/feedback-machines/build-a-feedback-machine/content-dependencies',
          'v1/feedback-machines/build-a-feedback-machine/what-a-feedback-machine-can-see',
        ],
      },
      {
        label: 'Use a Feedback Machine',
        collapsed: true,
        items: [
          'v1/feedback-machines/use',
          'v1/feedback-machines/use/what-students-see',
        ],
      },
      {
        label: 'Review, Adjust & Approve Results',
        collapsed: true,
        items: [
          'v1/feedback-machines/review-adjust-and-approve',
          'v1/feedback-machines/review-adjust-and-approve/human-in-the-loop',
          'v1/feedback-machines/review-adjust-and-approve/human-on-the-loop',
        ],
      },
      'v1/feedback-machines/bulk-grading-assist',
    ],
  },
  {
    label: 'Our Approach',
    items: [
      'v1/our-approach/our-approach',
      'v1/our-approach/why-iterative-feedback-works',
      'v1/our-approach/cheating-modes',
      'v1/our-approach/online-proctoring',
    ],
  },
  {
    label: 'IT Administration',
    items: [
      'v1/it-administration/it-administration',
      'v1/it-administration/lms-compatibility-matrix',
      {
        label: 'LMS Integrations',
        collapsed: true,
        items: [
          { label: 'Overview', slug: 'v1/it-administration/lms-integrations' },
          'v1/it-administration/lms-integrations/blackboard',
          'v1/it-administration/lms-integrations/brightspace',
          {
            label: 'Canvas',
            collapsed: true,
            items: [
              'v1/it-administration/lms-integrations/canvas',
              'v1/it-administration/lms-integrations/canvas/canvas-custom-fields',
            ],
          },
          'v1/it-administration/lms-integrations/moodle',
          'v1/it-administration/lms-integrations/feedback-machines-canvas-setup',
        ],
      },
      {
        label: 'Proctoring Integrations',
        collapsed: true,
        items: [
          { label: 'Overview', slug: 'v1/it-administration/proctoring-integrations' },
          'v1/it-administration/proctoring-integrations/honorlock-integration',
          'v1/it-administration/proctoring-integrations/proctorio-integration',
        ],
      },
      'v1/it-administration/excel-integration',
      'v1/it-administration/hecvat-documentation',
      'v1/it-administration/it-support',
    ],
  },
];
