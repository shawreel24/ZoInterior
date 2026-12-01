/**
 * Centralised Contact & Studio Configuration for ZO INTERIOR & CO.
 *
 * IMPORTANT:
 * - `email` and `instagramHandle` below are unconfirmed placeholders from
 *   Website Layout.pdf. Replace them with verified studio details before launch.
 * - Set `isConfirmed: true` and provide `instagramUrl` once the official
 *   Instagram URL and email address are verified.
 * - Set `formEndpoint` to your form backend (e.g. Formspree, Web3Forms, or
 *   custom API endpoint) to enable live enquiry submissions.
 */

export interface ContactConfig {
  studioName: string;
  tagline: string;
  location: string;
  email: string;
  emailConfirmed: boolean;
  instagramHandle: string;
  instagramUrl: string | null;
  instagramConfirmed: boolean;
  /**
   * Optional HTTP POST endpoint for enquiry form submissions.
   * When null, the form will validate inputs and inform the visitor that
   * online form delivery is not yet configured, rather than faking success.
   */
  formEndpoint: string | null;
}

export const CONTACT_CONFIG: ContactConfig = {
  studioName: 'ZO INTERIOR & CO.',
  tagline: 'Thoughtful interiors. Timeless living.',
  location: 'Aizawl, Mizoram, India',

  // PLACEHOLDER — Unconfirmed. Replace with official ZO INTERIOR & CO. email.
  email: 'hello@zointerior.com',
  emailConfirmed: false,

  // PLACEHOLDER — Unconfirmed. Replace with official Instagram handle and URL.
  instagramHandle: '@zointerior.co',
  instagramUrl: null,
  instagramConfirmed: false,

  // Set to a live endpoint (e.g. "https://formspree.io/f/xxxxxxx") when ready.
  formEndpoint: null,
};
