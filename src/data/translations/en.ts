import { links } from '@/data/links'
import type { City } from '@/data/foreignPolice'
import type { ContentTranslation, Institution } from './types'

/** Anglický preklad obsahu (témy, situácie, postupy). Fakty sú rovnaké ako v slovenskej verzii. */

/** Oddelenia cudzineckej polície (údaje ako v src/data/foreignPolice.ts). */
const policeHours = [
  'Monday, Wednesday, Friday: 7:30 – 15:30',
  'Tuesday: 7:30 – 15:00 (visas)',
  'Thursday: 7:30 – 14:00 (visas, temporary refuge)',
]
const policeNote = 'If you do not speak Slovak, bring someone who can help you.'
const foreignPolice: Record<City, Institution> = {
  kosice: {
    name: 'Foreign Police Department, Košice',
    details: [
      { label: 'Address', value: ['Trieda SNP 35, 040 01 Košice'] },
      { label: 'Office hours', value: policeHours },
      { label: 'Phone', value: ['+421 9619 31208'] },
    ],
    note: policeNote,
    mapUrl: links.officeMapKosice,
  },
  bratislava: {
    name: 'Foreign Police Department, Bratislava',
    details: [
      { label: 'Address', value: ['Račianska 62, 812 72 Bratislava'] },
      { label: 'Office hours', value: policeHours },
      { label: 'Phone', value: ['+421 961 570 635'] },
    ],
    note: policeNote,
    mapUrl: links.officeMapBratislava,
  },
}

const healthInsurer: Institution = {
  name: 'Health insurance company',
  details: [
    { label: 'Address', value: ['You will find the address on your insurance card or in your contract.'] },
    { label: 'Office hours', value: ['Depends on your insurance company'] },
    { label: 'Phone', value: ['You will find the number on your insurance card or in your contract.'] },
    { label: 'Language', value: ['Depends on your insurance company'] },
  ],
  note: 'If you do not speak Slovak, bring someone who can help you.',
}

const bookAppointment = {
  title: 'Book an appointment',
  text: 'Book an appointment at the Foreign Police department in the online booking system.',
}
const prepareDocuments = { title: 'Prepare the required documents', text: 'You will find the list in the Required documents section.' }
const waitForDecision = {
  title: 'Wait for the decision',
  text: 'The police will decide within 90 days of your application. Until they decide, you may stay in Slovakia.',
}

export const en: ContentTranslation = {
  foreignPolice,
  sectionLabels: {
    lehota: 'Deadline',
    postup: 'Steps',
    institucia: 'Where to go',
    doklady: 'Required documents',
    objednanie: 'How do I book an appointment?',
    kontrola: 'How do I check my appointment?',
  },
  bookingSteps: ['Open the booking system', 'Choose the department', 'Choose the date and time', 'Press the button Objednať termín (Book)'],
  themes: {
    pobyt: { name: 'Residence', description: 'Extension, change, interrupted studies' },
    zdravie: { name: 'Health', description: 'Doctor, insurance' },
    studium: { name: 'Studies', description: 'Interrupting or finishing your studies' },
    'strata-dokladov': { name: 'Lost documents', description: 'Residence permit, passport, insurance card' },
  },
  situations: {
    'strata-dokladu-o-pobyte': {
      title: 'Lost residence permit',
      description: 'You lost your residence card or it was stolen.',
      detail: {
        deadline: { urgency: 'medium', title: 'You have 5 working days', text: 'to report the loss and apply for a new residence permit' },
        steps: [
          bookAppointment,
          prepareDocuments,
          { title: 'Report the loss and apply', text: 'At the department, report the loss of the card and apply for a new residence permit.' },
          { title: 'Collect your new card', text: 'When the new card is ready, you will collect it at the department.' },
        ],
        institution: foreignPolice.kosice,
        documents: ['Valid passport', 'Completed application for a residence permit', 'Proof of payment of the administrative fee'],
        applicationForm: links.applicationForm,
        appointment: true,
      },
    },
    'predlzenie-pobytu': {
      title: 'Extending your residence',
      description: 'Your residence permit is about to expire.',
      detail: {
        deadline: { urgency: 'low', title: 'Apply no later than the last day your residence permit is valid', text: 'to extend your residence' },
        steps: [
          bookAppointment,
          prepareDocuments,
          { title: 'Apply for an extension', text: 'At the Foreign Police department, submit the application and pay the administrative fee.' },
          waitForDecision,
        ],
        institution: foreignPolice.kosice,
        documents: ['Valid passport', 'Confirmation from your school that you continue your studies', 'Confirmation of public health insurance'],
        appointment: true,
      },
    },
    'lekar-bez-poistenia': {
      title: 'Doctor without insurance',
      description: 'You need a doctor but you have no insurance.',
      detail: {
        deadline: { urgency: 'high', title: 'You must have insurance within 3 working days', text: 'of receiving your residence permit' },
        steps: [
          { title: 'Take your insurance card', text: 'The doctor will use it to check your insurance.' },
          { title: 'Say that you have public insurance', text: 'Name your insurance company when you register.' },
          { title: 'Pay only the co-payments', text: 'Treatment is paid by the insurance company; you only pay co-payments, for example for medicines.' },
          { title: 'Keep the receipts', text: 'Keep the receipts for your co-payments.' },
        ],
        institution: healthInsurer,
        documents: ['Valid passport', 'Insurance contract', 'Proof of payment of the insurance'],
        appointment: false,
      },
    },
    'prerusenie-studia': {
      title: 'Interrupting your studies',
      description: 'You interrupted your studies or you are finishing them.',
      detail: {
        deadline: { urgency: 'high', title: 'You have 3 working days', text: 'to tell the police that you stopped studying' },
        steps: [
          { title: 'Ask your school for a confirmation', text: 'Your school will confirm that your studies are interrupted.' },
          { title: 'Tell the police within 3 working days', text: 'At the Foreign Police department, report that the purpose of your residence (study) has ended.' },
          {
            title: 'If you want to stay, apply again',
            text: 'Residence is granted for one purpose only. For another purpose, such as work, submit a new application for temporary residence. Book an appointment in the booking system.',
          },
          waitForDecision,
        ],
        institution: foreignPolice.kosice,
        documents: ['Valid passport', 'Confirmation from your school that your studies are interrupted', 'Proof of payment of the administrative fee'],
        appointment: true,
      },
    },
    'strata-cestovneho-pasu': {
      title: 'Lost passport',
      description: 'You lost your passport or it was stolen.',
      detail: {
        deadline: { urgency: 'medium', title: 'You have 5 working days', text: 'to report the lost passport to the Foreign Police' },
        steps: [
          bookAppointment,
          { title: 'Report the lost passport', text: 'At the Foreign Police department, report that your passport was lost or stolen.' },
          { title: 'Apply for a new passport', text: 'A new passport is issued by the embassy or consulate of your country.' },
          { title: 'Report the new passport', text: 'Within 5 working days of receiving the new passport, report it at the Foreign Police department.' },
        ],
        institution: foreignPolice.kosice,
        documents: ['Residence permit', 'New passport, when you report it'],
        appointment: true,
      },
    },
    'strata-karty-poistenca': {
      title: 'Lost insurance card',
      description: 'You lost your health insurance card.',
      detail: {
        deadline: { urgency: 'low', title: 'Report it as soon as possible', text: 'to the insurance company that issued the card' },
        steps: [
          {
            title: 'Report the loss to your insurance company',
            text: 'With public insurance: online, in the app or at a branch. With commercial insurance: to whoever sold you the insurance.',
          },
          { title: 'Ask for a new card', text: 'Všeobecná zdravotná poisťovňa issues a new card within 30 days at the latest. Other insurers have their own deadlines.' },
          {
            title: 'Until the card arrives, ask for a replacement certificate',
            text: 'At Všeobecná zdravotná poisťovňa, you get it on the spot at any branch. It is valid for 3 months.',
          },
        ],
        institution: healthInsurer,
        documents: ['Residence permit or passport', 'Contract number, if you have commercial insurance'],
        appointment: false,
      },
    },
    'poskodenie-dokladu-o-pobyte': {
      title: 'Damaged residence permit',
      description: 'The card is damaged or cannot be read.',
      detail: {
        deadline: { urgency: 'medium', title: 'You have 5 working days', text: 'to report the damage and apply for a new residence permit' },
        steps: [
          bookAppointment,
          prepareDocuments,
          {
            title: 'Report the damage and apply',
            text: 'At the department, report the damage, hand in the damaged card and apply for a new residence permit.',
          },
          { title: 'Collect your new card', text: 'When the new card is ready, you will collect it at the department.' },
        ],
        institution: foreignPolice.kosice,
        documents: [
          'Valid passport',
          'Damaged residence permit',
          'Completed application for a residence permit',
          'One colour photo, 3 × 3.5 cm',
          'Proof of payment of the administrative fee',
        ],
        applicationForm: links.applicationForm,
        appointment: true,
      },
    },
  },
}
