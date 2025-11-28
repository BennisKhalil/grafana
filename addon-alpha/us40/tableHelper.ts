import { ENABLE_TABLE_HEADER_CENTERED_VERTICALLY } from '../../public/app/core/constants/featureFlags';
import { shouldDoFeature } from "../helper";


export const centerTableHeaderColumnVertically = () => {
    if (shouldDoFeature(ENABLE_TABLE_HEADER_CENTERED_VERTICALLY)) {
        injectTableHeaderCenteredVertically();
    }
}

export function injectTableHeaderCenteredVertically() {
  const styleId = 'grafana-table-header-centered-vertically-css';

  const existingStyle = document.getElementById(styleId);
  if (existingStyle) {
    existingStyle.remove();
  }

  const style = document.createElement('style');
  style.id = styleId;
  style.textContent = `
\      .rdg-header-row .rdg-cell {
        align-items: center;
        display: flex;
      }

      .rdg-header-row .rdg-cell button{
        align-items: center;
        align-self: center;
      }

      .rdg-header-row .rdg-cell svg{
        align-items: center;
        align-self: center;
      }
  `;
  document.head.appendChild(style);
}
