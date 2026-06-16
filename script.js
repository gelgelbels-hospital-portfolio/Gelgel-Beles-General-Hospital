'use strict';

document.documentElement.classList.add('js');

const equipmentItems = [
  { department: 'Emergency & Critical Care', name: 'Multiparameter patient monitors', purpose: 'Continuous observation of vital signs for patients requiring close monitoring.', priority: 'Essential for opening', phase: 'Opening preparation', utility: 'Stable power, UPS for critical units, network option and suitable mounting.', lifecycle: 'User training, electrical-safety testing, preventive maintenance and periodic calibration.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Emergency & Critical Care', name: 'Defibrillators', purpose: 'Resuscitation and treatment of selected life-threatening cardiac rhythms.', priority: 'Essential for opening', phase: 'Opening preparation', utility: 'Reliable charging point, accessible location and resuscitation trolley integration.', lifecycle: 'Daily readiness checks, battery management, pads/consumables and scheduled safety testing.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Emergency & Critical Care', name: 'Electrocardiograph machines', purpose: 'Recording cardiac electrical activity to support clinical assessment.', priority: 'Essential for opening', phase: 'Opening preparation', utility: 'Mains or battery operation, data/reporting workflow and privacy-conscious placement.', lifecycle: 'Lead and cable inspection, paper/consumables, cleaning and calibration checks.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Emergency & Critical Care', name: 'Oxygen concentrators', purpose: 'Supplementary oxygen where clinically appropriate and supply conditions permit.', priority: 'Essential for opening', phase: 'Opening preparation', utility: 'Stable electricity, ventilation and safe location away from ignition sources.', lifecycle: 'Filter care, oxygen-concentration verification and backup supply arrangement.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Emergency & Critical Care', name: 'Medical oxygen source, manifold and distribution', purpose: 'Reliable oxygen supply to defined clinical areas.', priority: 'Essential for opening', phase: 'Facility assessment', utility: 'Dedicated compliant space, piping/terminal design, alarms, ventilation and emergency reserve.', lifecycle: 'Leak testing, purity verification, cylinder management, alarm testing and maintenance contract.', status: 'Capacity: TBC • Procurement: Not assessed' },
  { department: 'Emergency & Critical Care', name: 'Portable suction machines', purpose: 'Removal of secretions and fluids during emergency and bedside care.', priority: 'Essential for opening', phase: 'Opening preparation', utility: 'Electrical outlet or charged battery, collection jars and infection-control setup.', lifecycle: 'Tubing and filters, cleaning, vacuum testing and battery care.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Emergency & Critical Care', name: 'Ventilators', purpose: 'Mechanical respiratory support for appropriately staffed and equipped critical-care pathways.', priority: 'Expansion-stage', phase: 'Future critical-care expansion', utility: 'Medical gases, UPS, appropriate room, monitoring and trained clinical team.', lifecycle: 'Specialist training, consumables, calibration, preventive maintenance and service support.', status: 'Quantity: TBC • Procurement: Future assessment' },
  { department: 'Emergency & Critical Care', name: 'Infusion and syringe pumps', purpose: 'Controlled delivery of intravenous fluids and medicines.', priority: 'Recommended', phase: 'Opening or consolidation based on scope', utility: 'Charging/storage area, electrical safety and compatible IV consumables.', lifecycle: 'Dose-safety training, battery checks, calibration and fleet standardisation.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Emergency & Critical Care', name: 'Emergency trolleys and resuscitation equipment', purpose: 'Organised rapid access to essential emergency medicines, airway and circulation equipment.', priority: 'Essential for opening', phase: 'Opening preparation', utility: 'Accessible parking position, tamper-evident control and restocking system.', lifecycle: 'Shift checks, expiry monitoring, standard layout and drill-based training.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Outpatient & Inpatient Care', name: 'Examination couches', purpose: 'Safe patient examination in consultation and treatment rooms.', priority: 'Essential for opening', phase: 'Opening preparation', utility: 'Room fit, privacy screen, accessible height where feasible and cleaning clearance.', lifecycle: 'Upholstery inspection, cleaning compatibility and mechanical checks.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Outpatient & Inpatient Care', name: 'Hospital beds and pressure-relieving mattresses', purpose: 'Safe inpatient accommodation, positioning and pressure-injury prevention.', priority: 'Essential for opening', phase: 'Opening preparation', utility: 'Space, nurse access, power for electric beds where selected and appropriate bedhead services.', lifecycle: 'Mattress integrity, brakes/rails inspection, cleaning and spare-part planning.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Outpatient & Inpatient Care', name: 'Stretchers and wheelchairs', purpose: 'Safe movement of patients through emergency, diagnostic and inpatient pathways.', priority: 'Essential for opening', phase: 'Opening preparation', utility: 'Accessible routes, lift compatibility and secure storage points.', lifecycle: 'Brake, wheel, rail and upholstery inspection with cleaning controls.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Operating Theatre', name: 'Operating tables', purpose: 'Patient positioning and support during approved surgical procedures.', priority: 'Recommended', phase: 'Service consolidation', utility: 'Theatre footprint, electrical supply if powered and compatible accessories.', lifecycle: 'User training, mechanical/electrical inspection and preventive maintenance.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Operating Theatre', name: 'Anaesthesia workstations', purpose: 'Delivery of anaesthesia and ventilation during surgery.', priority: 'Recommended', phase: 'Service consolidation', utility: 'Medical gases, scavenging, UPS, ventilation and trained anaesthesia team.', lifecycle: 'Pre-use checks, vaporiser control, calibration, consumables and specialist service contract.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Operating Theatre', name: 'Electrosurgical units', purpose: 'Cutting and coagulation during selected surgical procedures.', priority: 'Recommended', phase: 'Service consolidation', utility: 'Safe power, appropriate earthing and compatible accessories.', lifecycle: 'Electrical-safety testing, user training, cable inspection and calibration.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Operating Theatre', name: 'Theatre lights', purpose: 'High-quality illumination of the surgical field.', priority: 'Recommended', phase: 'Service consolidation', utility: 'Ceiling structural review, dedicated power and emergency backup.', lifecycle: 'Illuminance verification, arm/brake checks and planned lamp or module replacement.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Operating Theatre', name: 'Surgical instrument sets', purpose: 'Procedure-specific instruments for approved surgical scope.', priority: 'Recommended', phase: 'Service consolidation', utility: 'Compatibility with sterilisation process, secure storage and traceability.', lifecycle: 'Count sheets, inspection, repair, replacement and sterilisation tracking.', status: 'Sets: TBC • Procurement: Not assessed' },
  { department: 'CSSD & Sterilisation', name: 'Steam sterilisers / autoclaves', purpose: 'Sterilisation of compatible reusable medical devices.', priority: 'Essential before invasive services', phase: 'Opening or consolidation based on scope', utility: 'Treated water, drainage, power/steam, ventilation and clean/dirty zoning.', lifecycle: 'Cycle validation, biological/chemical indicators, maintenance and operator training.', status: 'Capacity: TBC • Procurement: Not assessed' },
  { department: 'CSSD & Sterilisation', name: 'Instrument washer or washer-disinfector', purpose: 'Controlled cleaning and thermal disinfection of reusable instruments.', priority: 'Recommended', phase: 'Service consolidation', utility: 'Water quality, drainage, power, ventilation and workflow separation.', lifecycle: 'Process validation, detergents, filters and preventive maintenance.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'CSSD & Sterilisation', name: 'Sterilisation packing and storage systems', purpose: 'Inspection, preparation, packaging and protected sterile storage.', priority: 'Essential before invasive services', phase: 'Opening preparation', utility: 'Clean area, suitable work surfaces, controlled storage and traceability.', lifecycle: 'Packaging quality controls, stock rotation and environmental monitoring.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Maternity & Neonatal Care', name: 'Delivery beds', purpose: 'Safe positioning and care during labour and delivery.', priority: 'Essential for opening', phase: 'Opening preparation', utility: 'Delivery-room space, cleaning clearance and access to oxygen/suction.', lifecycle: 'Mechanical inspection, accessory checks and infection-control cleaning.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Maternity & Neonatal Care', name: 'Foetal monitors', purpose: 'Assessment of foetal heart rate and uterine activity where clinically indicated.', priority: 'Recommended', phase: 'Opening preparation', utility: 'Reliable power or battery, appropriate beds and secure data/reporting process.', lifecycle: 'Transducer care, belts/consumables, calibration checks and staff competency.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Maternity & Neonatal Care', name: 'Infant warmers and neonatal resuscitation equipment', purpose: 'Thermal support and immediate newborn stabilisation.', priority: 'Essential for opening', phase: 'Opening preparation', utility: 'Stable power, oxygen/suction access and resuscitation space.', lifecycle: 'Temperature verification, alarms, consumables, cleaning and regular drills.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Maternity & Neonatal Care', name: 'Phototherapy units', purpose: 'Treatment of selected neonatal jaundice cases within approved clinical capability.', priority: 'Recommended', phase: 'Service consolidation', utility: 'Safe power, irradiance monitoring and suitable neonatal care area.', lifecycle: 'Irradiance testing, lamp/module tracking, eye protection and cleaning.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Maternity & Neonatal Care', name: 'Neonatal incubators', purpose: 'Controlled thermal environment for selected newborns requiring enhanced care.', priority: 'Expansion-stage', phase: 'Future neonatal expansion', utility: 'Stable power, UPS, oxygen as required, monitoring and specialised staff.', lifecycle: 'Temperature/humidity calibration, alarm testing, filters and specialist maintenance.', status: 'Quantity: TBC • Procurement: Future assessment' },
  { department: 'Diagnostic Imaging', name: 'Ultrasound system', purpose: 'Non-ionising diagnostic imaging for approved general, obstetric and other examinations.', priority: 'Essential for opening', phase: 'Opening preparation', utility: 'Stable power, suitable room, reporting workstation and data storage.', lifecycle: 'Probe care, user competency, electrical safety and preventive maintenance.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Diagnostic Imaging', name: 'Digital X-ray system', purpose: 'General radiographic examinations within an approved imaging service.', priority: 'Essential for opening', phase: 'Opening preparation', utility: 'Shielding assessment, controlled area, stable power, earthing, HVAC and image system.', lifecycle: 'Radiation-quality assurance, detector care, calibration and licensed service support.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Diagnostic Imaging', name: 'Radiation-protection and dose-monitoring equipment', purpose: 'Protection of patients, staff and the public in ionising-radiation areas.', priority: 'Essential for opening', phase: 'Before X-ray commissioning', utility: 'Room-specific shielding design, signage and controlled storage.', lifecycle: 'Inspection, personal monitoring programme, records and periodic verification.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Medical Laboratory', name: 'Haematology analyser', purpose: 'Automated blood-cell analysis for the approved laboratory test menu.', priority: 'Essential for opening', phase: 'Opening preparation', utility: 'Stable power/UPS, temperature control, water if required and LIS option.', lifecycle: 'Quality control, reagents, calibration, preventive maintenance and service access.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Medical Laboratory', name: 'Clinical chemistry analyser', purpose: 'Biochemical testing within the approved laboratory scope.', priority: 'Essential for opening', phase: 'Opening preparation', utility: 'Stable power/UPS, water quality where required, drainage and temperature control.', lifecycle: 'Internal/external quality assurance, reagents, calibration and maintenance contract.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Medical Laboratory', name: 'Microscopes, centrifuges and incubators', purpose: 'Core specimen preparation and examination activities.', priority: 'Essential for opening', phase: 'Opening preparation', utility: 'Stable benches, power, safe workflow and appropriate ventilation.', lifecycle: 'Cleaning, balancing, temperature/speed verification and maintenance logs.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Medical Laboratory', name: 'Laboratory refrigerators and freezers', purpose: 'Controlled storage of specimens, reagents and quality-control materials.', priority: 'Essential for opening', phase: 'Opening preparation', utility: 'Dedicated protected outlets, backup power and continuous temperature monitoring.', lifecycle: 'Temperature logs, alarm testing, defrost/cleaning and contingency storage plan.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Medical Laboratory', name: 'Class II biosafety cabinet', purpose: 'Personnel, product and environmental protection for selected laboratory procedures.', priority: 'Recommended', phase: 'Based on approved test menu', utility: 'Appropriate room airflow, stable power and safe exhaust/recirculation assessment.', lifecycle: 'Certification, filter management, decontamination and user competency.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Pharmacy', name: 'Medicine shelving, secure cabinets and dispensing counters', purpose: 'Organised, secure storage and controlled dispensing of medicines.', priority: 'Essential for opening', phase: 'Opening preparation', utility: 'Temperature-controlled room, security, ergonomic workflow and stock system.', lifecycle: 'Stock rotation, cleaning, access control and periodic condition review.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Pharmacy', name: 'Pharmacy refrigerator and temperature monitoring', purpose: 'Controlled cold-chain storage of temperature-sensitive products.', priority: 'Essential for opening', phase: 'Opening preparation', utility: 'Dedicated backup power, alarms and restricted placement.', lifecycle: 'Continuous logs, calibration, alarm response and backup storage arrangement.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Dental Care', name: 'Dental chair and treatment unit', purpose: 'Integrated patient positioning, lighting, instruments, water and suction for dental care.', priority: 'Recommended', phase: 'Service consolidation', utility: 'Power, treated water, drainage, compressor, suction and infection-control layout.', lifecycle: 'Waterline management, servicing, electrical safety and spare-part support.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Physiotherapy', name: 'Treatment couches, mobility aids and exercise equipment', purpose: 'Assessment, mobility training and rehabilitation support.', priority: 'Recommended', phase: 'Service consolidation', utility: 'Accessible space, safe flooring and secure storage.', lifecycle: 'Inspection, cleaning, load limits and replacement planning.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Ambulance', name: 'Ambulance stretcher, oxygen, suction and emergency kit', purpose: 'Safe transport and initial support during patient transfer.', priority: 'Essential for opening', phase: 'Opening preparation', utility: 'Vehicle mounting, charging, secure oxygen storage and communication system.', lifecycle: 'Shift checks, consumable replenishment, cylinder control and equipment servicing.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Biomedical Engineering', name: 'Electrical-safety analyser and basic calibration tools', purpose: 'Acceptance checks, preventive maintenance and initial troubleshooting of medical equipment.', priority: 'Recommended', phase: 'Opening preparation', utility: 'Safe workshop, protected power, test leads and documentation system.', lifecycle: 'Reference calibration, competency development, software updates and secure storage.', status: 'Quantity: TBC • Procurement: Not assessed' },
  { department: 'Biomedical Engineering', name: 'Maintenance workbench, tool sets and spare-parts storage', purpose: 'Organised technical support and equipment repair coordination.', priority: 'Essential for opening', phase: 'Opening preparation', utility: 'Workshop ventilation, ESD controls where needed, lighting and secure storage.', lifecycle: 'Tool control, stock records, safety procedures and service-history documentation.', status: 'Quantity: TBC • Procurement: Not assessed' }
];

function setupNavigation() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.primary-nav');
  if (!toggle || !nav) return;

  const closeMenu = () => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation menu');
    nav.classList.remove('open');
    document.body.classList.remove('menu-open');
  };

  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    toggle.setAttribute('aria-label', open ? 'Open navigation menu' : 'Close navigation menu');
    nav.classList.toggle('open', !open);
    document.body.classList.toggle('menu-open', !open);
  });

  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 980) closeMenu();
  });
}

function setupPhaseTabs() {
  const tabs = [...document.querySelectorAll('[data-phase-tab]')];
  const panels = [...document.querySelectorAll('[data-phase-panel]')];
  if (!tabs.length) return;

  const activate = tab => {
    const phase = tab.dataset.phaseTab;
    tabs.forEach(item => item.setAttribute('aria-selected', String(item === tab)));
    panels.forEach(panel => { panel.hidden = panel.dataset.phasePanel !== phase; });
    tab.focus({ preventScroll: true });
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(tab));
    tab.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      let nextIndex = index;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = tabs.length - 1;
      activate(tabs[nextIndex]);
    });
  });
}

function setupEquipmentTable() {
  const body = document.querySelector('#equipment-body');
  const search = document.querySelector('#equipment-search');
  const department = document.querySelector('#equipment-department');
  const priority = document.querySelector('#equipment-priority');
  const reset = document.querySelector('#equipment-reset');
  const count = document.querySelector('#equipment-count');
  if (!body || !search || !department || !priority || !reset || !count) return;

  [...new Set(equipmentItems.map(item => item.department))]
    .sort((a, b) => a.localeCompare(b))
    .forEach(name => {
      const option = document.createElement('option');
      option.value = name;
      option.textContent = name;
      department.append(option);
    });

  const createCell = (label, html) => {
    const cell = document.createElement('td');
    cell.dataset.label = label;
    cell.innerHTML = html;
    return cell;
  };

  const render = () => {
    const query = search.value.trim().toLowerCase();
    const departmentValue = department.value;
    const priorityValue = priority.value;
    const filtered = equipmentItems.filter(item => {
      const haystack = `${item.department} ${item.name} ${item.purpose} ${item.priority} ${item.phase} ${item.utility} ${item.lifecycle}`.toLowerCase();
      return (!query || haystack.includes(query)) &&
        (departmentValue === 'all' || item.department === departmentValue) &&
        (priorityValue === 'all' || item.priority === priorityValue);
    });

    body.replaceChildren();
    filtered.forEach(item => {
      const row = document.createElement('tr');
      row.append(
        createCell('Department', `<strong>${item.department}</strong>`),
        createCell('Equipment', `<strong>${item.name}</strong>`),
        createCell('Clinical purpose', item.purpose),
        createCell('Priority / phase', `<span class="priority-badge">${item.priority}</span><small>${item.phase}</small>`),
        createCell('Utilities & installation', item.utility),
        createCell('Lifecycle considerations', item.lifecycle),
        createCell('Quantity / status', item.status)
      );
      body.append(row);
    });

    count.textContent = `${filtered.length} of ${equipmentItems.length} preliminary equipment categories shown.`;
    if (!filtered.length) {
      const row = document.createElement('tr');
      const cell = document.createElement('td');
      cell.colSpan = 7;
      cell.textContent = 'No equipment categories match the selected filters.';
      row.append(cell);
      body.append(row);
    }
  };

  search.addEventListener('input', render);
  department.addEventListener('change', render);
  priority.addEventListener('change', render);
  reset.addEventListener('click', () => {
    search.value = '';
    department.value = 'all';
    priority.value = 'all';
    render();
    search.focus();
  });
  render();
}

function setupCopyContact() {
  const button = document.querySelector('#copy-contact');
  const status = document.querySelector('#copy-status');
  if (!button || !status) return;

  button.addEventListener('click', async () => {
    const text = button.dataset.copy || '';
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = 'Contact details copied.';
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.append(textarea);
      textarea.select();
      const successful = document.execCommand('copy');
      textarea.remove();
      status.textContent = successful ? 'Contact details copied.' : 'Copy failed. Please select the contact details manually.';
    }
    window.setTimeout(() => { status.textContent = ''; }, 3500);
  });
}

function setupReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    elements.forEach(element => element.classList.add('visible'));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  elements.forEach(element => observer.observe(element));
}

function setupServiceWorker() {
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./service-worker.js').catch(() => {
        // The website remains fully usable if service-worker registration is unavailable.
      });
    });
  }
}

function initialise() {
  setupNavigation();
  setupPhaseTabs();
  setupEquipmentTable();
  setupCopyContact();
  setupReveal();
  setupServiceWorker();
  const year = document.querySelector('#current-year');
  if (year) year.textContent = new Date().getFullYear();
}

document.addEventListener('DOMContentLoaded', initialise);
