import { useId, useState } from "react";
import { CheckIcon } from "@/components/icons/CheckIcon";
import { DismissIcon } from "@/components/icons/DismissIcon";
import { StatusIcon } from "@/components/icons/StatusIcon";
import { Button } from "@/components/primitives/Button";
import { InfoBadge } from "@/components/primitives/InfoBadge";
import { ButtonGalleryLayout } from "@/pages/button/ButtonGalleryLayout";
import {
  infoBadgeColors,
  infoBadgeExample,
  infoBadgeSource,
} from "./infoBadgePageData";

const badgeIcons = {
  attention: <StatusIcon symbol="attention" />,
  informational: <StatusIcon symbol="information" />,
  success: <CheckIcon />,
  caution: <StatusIcon symbol="warning" />,
  critical: <DismissIcon />,
};

export function InfoBadgePage() {
  const [unread, setUnread] = useState(9);
  const unreadDescription = useId();

  return (
    <ButtonGalleryLayout
      title="InfoBadge"
      description="Draw attention to new activity with a dot, an icon, or a count."
      source={infoBadgeSource}
      example={infoBadgeExample}
    >
      <section>
        <h2 id="info-badge-styles" className="mb-4 typography-subtitle">
          Badge styles
        </h2>
        <div className="rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault px-3 sm:px-4">
          <table
            aria-labelledby="info-badge-styles"
            className="w-full table-fixed text-center typography-body"
          >
            <thead className="typography-caption text-TextFillColorSecondary">
              <tr>
                <th scope="col" className="w-2/5 py-3 text-start font-normal">
                  Color
                </th>
                <th scope="col" className="py-3 font-normal">
                  Dot
                </th>
                <th scope="col" className="py-3 font-normal">
                  Icon
                </th>
                <th scope="col" className="py-3 font-normal">
                  Number
                </th>
              </tr>
            </thead>
            <tbody>
              {infoBadgeColors.map(({ label, color }) => (
                <tr
                  key={color}
                  className="border-t border-DividerStrokeColorDefault"
                >
                  <th
                    scope="row"
                    className="py-3 pe-2 text-start font-normal wrap-anywhere"
                  >
                    {label}
                  </th>
                  <td>
                    <InfoBadge color={color} aria-label={`${label} dot`} />
                  </td>
                  <td>
                    <InfoBadge
                      color={color}
                      icon={badgeIcons[color]}
                      aria-label={`${label} icon`}
                    />
                  </td>
                  <td>
                    <InfoBadge color={color} value={12} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="mb-4 typography-subtitle">Unread messages</h2>
        <div className="flex flex-wrap gap-3 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-4">
          <Button
            aria-describedby={unreadDescription}
            onClick={() => setUnread(0)}
          >
            Inbox
            {unread > 0 && <InfoBadge value={unread} aria-hidden="true" />}
          </Button>
          <Button onClick={() => setUnread((count) => count + 1)}>
            Add message
          </Button>
          <span id={unreadDescription} role="status" className="sr-only">
            {unread} unread {unread === 1 ? "message" : "messages"}
          </span>
        </div>
      </section>
    </ButtonGalleryLayout>
  );
}
