export const VULN_PATTERNS: RegExp[] = [
  /\.php$/i,
  /\.asp$/i,
  /\.aspx$/i,
  /\.cgi$/i,
  /\/wp-admin/i,
  /\/wp-login/i,
  /\/wp-content\/uploads/i,
  /\/xmlrpc\.php/i,
  /\/\.env/i,
  /\/\.git/i,
  /\/\.config/i,
  /\/\.htaccess/i,
  /\/admin\/?$/i,
  /\/phpmyadmin/i,
  /\/manager\/?$/i,
  /\/alfacgiapi/i,
  /\/cgi-bin/i,
  /\/shell/i,
  /\/eval-stdin/i,
  /\/actuator/i,
  /\/solr/i,
];

export function isVulnScan(pathname: string): boolean {
  return VULN_PATTERNS.some((p) => p.test(pathname));
}
