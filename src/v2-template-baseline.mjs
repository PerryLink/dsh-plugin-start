export const START_TEMPLATE_V2 = {
  dshVersion: '0.3.0-rc.3',
  cordisVersion: '4.2.1',
  esmOnly: true,
  volatileSettings: true,
  includesWaiverFile: '.dsh-waiver.yml',
  readmeLocales: ['zh', 'en', 'es', 'pt', 'hi'],
};

/**
 * @param {{ type?: string, engines?: { dsh?: string } } | undefined} pkg
 */
export function validateGeneratedStarterManifest(pkg) {
  const errors = [];
  if (pkg?.type !== 'module') errors.push('must_be_esm_module');
  const dshRange = String(pkg?.engines?.dsh || '');
  if (!dshRange.includes('0.3.0') && !dshRange.includes('0.4.0')) errors.push('missing_dsh_0_3_0_or_0_4_0_range');
  return { valid: errors.length === 0, errors };
}
