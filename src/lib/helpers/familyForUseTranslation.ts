import { m } from '$lib/paraglide/messages';
import capitalize from '$lib/helpers/capitalize';
import type { ProductFamily, Use } from '$lib/types';

const map = {
  'soldering-fluxes': {
    'selective-soldering': m.soldering_fluxes_for_selective_soldering(),
    'wave-soldering': m.soldering_fluxes_for_wave_soldering(),
    'reflow-soldering': m.soldering_fluxes_for_reflow_soldering(),
    'hand-soldering': m.soldering_fluxes_for_hand_soldering(),
    'stencil-printing': m.soldering_fluxes_for_stencil_printing(),
    'rework-and-repair': m.soldering_fluxes_for_rework_and_repair(),
    'OSP-soldering': m.soldering_fluxes_for_OSP_soldering(),
    'jet-fluxing': m.soldering_fluxes_for_jet_fluxing(),
    'spray-fluxing': m.soldering_fluxes_for_spray_fluxing(),
    'foam-fluxing': m.soldering_fluxes_for_foam_fluxing(),
    'pre-tinning': m.soldering_fluxes_for_pre_tinning(),
    'dip-soldering': m.soldering_fluxes_for_dip_soldering(),
    dispensing: m.soldering_fluxes_for_dispensing(),
    'dip-fluxing': m.soldering_fluxes_for_dip_fluxing()
  },
  'solder-wires': {
    'low-melting-point-soldering': m.solder_wires_for_low_melting_point_soldering(),
    'lead-free-soldering': m.solder_wires_for_lead_free_soldering(),
    'lead-based-soldering': m.solder_wires_for_lead_based_soldering(),
    'hand-soldering': m.solder_wires_for_hand_soldering(),
    'rework-and-repair': m.solder_wires_for_rework_and_repair(),
    'robot-soldering': m.solder_wires_for_robot_soldering(),
    'laser-soldering': m.solder_wires_for_laser_soldering()
  },
  'solder-pastes': {
    'low-melting-point-soldering': m.solder_pastes_for_low_melting_point_soldering(),
    'lead-free-soldering': m.solder_pastes_for_lead_free_soldering(),
    'lead-based-soldering': m.solder_pastes_for_lead_based_soldering(),
    'reflow-soldering': m.solder_pastes_for_reflow_soldering(),
    'stencil-printing': m.solder_pastes_for_stencil_printing(),
    'rework-and-repair': m.solder_pastes_for_rework_and_repair(),
    'solder-paste-jetting': m.solder_pastes_for_solder_paste_jetting(),
    dispensing: m.solder_pastes_for_dispensing(),
    'vapor-phase-soldering': m.solder_pastes_for_vapor_phase_soldering()
  },
  'solder-alloys': {
    'low-melting-point-soldering': m.solder_alloys_for_low_melting_point_soldering(),
    'lead-free-soldering': m.solder_alloys_for_lead_free_soldering(),
    'lead-based-soldering': m.solder_alloys_for_lead_based_soldering(),
    'selective-soldering': m.solder_alloys_for_selective_soldering(),
    'wave-soldering': m.solder_alloys_for_wave_soldering(),
    'pre-tinning': m.solder_alloys_for_pre_tinning(),
    'dip-soldering': m.solder_alloys_for_dip_soldering()
  },
  auxiliaries: {
    'low-melting-point-soldering': m.auxiliaries_for_low_melting_point_soldering(),
    'selective-soldering': m.auxiliaries_for_selective_soldering(),
    'wave-soldering': m.auxiliaries_for_wave_soldering(),
    'reflow-soldering': m.auxiliaries_for_reflow_soldering(),
    'hand-soldering': m.auxiliaries_for_hand_soldering(),
    'stencil-printing': m.auxiliaries_for_stencil_printing(),
    'rework-and-repair': m.auxiliaries_for_rework_and_repair(),
    'foam-fluxing': m.auxiliaries_for_foam_fluxing(),
    'solder-paste-jetting': m.auxiliaries_for_solder_paste_jetting(),
    'pre-tinning': m.auxiliaries_for_pre_tinning(),
    'dip-soldering': m.auxiliaries_for_dip_soldering(),
    dispensing: m.auxiliaries_for_dispensing(),
    'solder-bath-conditioning': m.auxiliaries_for_solder_bath_conditioning(),
    'general-cleaning': m.auxiliaries_for_general_cleaning()
  },
  'fluxing-systems': {
    'selective-soldering': m.fluxing_systems_for_selective_soldering(),
    'wave-soldering': m.fluxing_systems_for_wave_soldering(),
    'jet-fluxing': m.fluxing_systems_for_jet_fluxing(),
    'spray-fluxing': m.fluxing_systems_for_spray_fluxing()
  }
};

export default function (family: ProductFamily, use: Use) {
  if (family.id in map) {
    const uses = map[family.id as keyof typeof map];
    if (use.id in uses) {
      return capitalize(uses[use.id as keyof typeof uses]);
    }
  }

  return capitalize(m.family_for_use({ family: family.namePlural, use: use.text }));
}
