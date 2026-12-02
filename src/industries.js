// Gerbo AI Invoice industry dashboards. Format: [id, label, icon, description, subdomain (if different from id)]


const rows = [
  ['mechanics', 'Mechanics', '🔧', 'Job cards & workshop invoices'],
  ['accounting', 'Accounting', '📊', 'Tax invoices & client billing'],
  ['healthcare', 'Healthcare', '🏥', 'Medical billing & patient quotes'],
  ['electrical', 'Electrical', '⚡', 'Quotes & COC reference tracking'],
  ['plumbing', 'Plumbing', '🔩', 'On-site quotes & same-day invoices'],
  ['construction', 'Construction', '🏗️', 'Project invoicing & estimates'],
  ['cleaning', 'Cleaning', '🧹', 'Recurring quotes & job scheduling'],
  ['solar', 'Solar', '☀️', 'Installation proposals & deposits', 'solarinstallation.gerboai.com'],
  ['legal', 'Legal', '⚖️', 'Fee notes & client proposals'],
  ['security', 'Security', '🔒', 'Service contracts & invoicing'],
  ['landscaping', 'Landscaping', '🌿', 'Quotes & maintenance billing'],
  ['logistics', 'Logistics', '🚚', 'Delivery & freight invoicing'],
  ['photography', 'Photography', '📸', 'Session packages & event billing'],
  ['realestate', 'Real Estate', '🏠', 'Rental & commission invoicing', 'realestate.gerboai.com'],
  ['flooring', 'Flooring', '🪵', 'Material & labour billing'],
  ['hvac', 'HVAC', '❄️', 'Service & maintenance invoicing'],
  ['painting', 'Painting', '🎨', 'Quotes & job card tracking'],
  ['retail', 'Retail', '🛍️', 'Sales & POS invoicing'],
  ['hotel', 'Hotel', '🏨', 'Guest billing & event invoicing'],
  ['education', 'Education', '🎓', 'School fee & parent billing'],
  ['carpentry', 'Carpentry', '🪚', 'Custom job quotes & invoices'],
  ['towing', 'Towing', '🚗', 'Recovery & storage invoicing',],
  ['welding', 'Welding', '🔥', 'Job cards & fabrication billing'],
  ['technology', 'Technology', '💻', 'IT services & software licensing'],
  ['upholstery', 'Upholstery', '🪑', 'Furniture repair & customization'],
  ['virtualservice', 'Virtual Services', '🖥️', 'Remote support & online consultations', 'virtualservice.gerboai.com'],
  ['pest-control', 'Pest Control', '🐛', 'Treatment quotes & invoices', 'pestcontrol.gerboai.com'],
  ['pool-services', 'Pool Services', '🏊', 'Maintenance & chemical billing', 'poolservices.gerboai.com'],
  ['window-repair', 'Window Repair', '🪟', 'Repair quotes & call-out invoices', 'windowrepair.gerboai.com'],
  ['restaurant', 'Restaurant', '🍽️', 'Order, catering & event billing'],
]

const DOMAIN = 'gerboai.com'
export const INDUSTRIES = rows.map(([id, label, icon, desc, host]) => ({
  id,
  label,
  icon,
  desc,
  url: `https://${host || `${id}.${DOMAIN}`}`,
}))
