import {
    GitBranch,
    Workflow,
    Layers,
    CircleHelp,
} from "lucide-react";

import serviceNowLogo from "../assets/servicenow.png";
import pegaLogo from "../assets/pega.png";

const PLATFORM_DETAILS = {
    auto: {
        label: "Auto Detect",
        Icon: CircleHelp,
        color: "#2dd4bf",
    },

    servicenow: {
        label: "ServiceNow",
        Icon: Layers,
        color: "#81b5a1",
    },

    pega: {
        label: "Pega",
        Icon: GitBranch,
        color: "#60a5fa",
    },

    camunda: {
        label: "Camunda",
        Icon: Workflow,
        color: "#f59e0b",
    },

    dmn: {
        label: "DMN",
        Icon: GitBranch,
        color: "#a78bfa",
    },
};

export default function PlatformIdentity({
                                             platform = "auto",
                                             showIcon = true,
                                         }) {
    if (platform === "servicenow") {
        return (
            <img
                src={serviceNowLogo}
                alt="ServiceNow"
                className="servicenow-logo"
            />
        );
    }
    if (platform === "pega") {
        return (
            <img
                src={pegaLogo}
                alt="Pega"
                className="pega-logo"
            />
        );
    }
    const details =
        PLATFORM_DETAILS[platform] ||
        PLATFORM_DETAILS.auto;

    const Icon = details.Icon;

    return (
        <span className="platform-identity">
      {showIcon && (
          <span
              className="platform-identity-icon"
              style={{
                  color: details.color,
                  backgroundColor:
                      details.color + "18",
              }}
          >
          <Icon
              size={19}
              aria-hidden="true"
          />
        </span>
      )}

            <span className="platform-identity-name">
        {details.label}
      </span>
    </span>
    );
}