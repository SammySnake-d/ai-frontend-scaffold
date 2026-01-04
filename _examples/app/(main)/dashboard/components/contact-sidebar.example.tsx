/**
 * Contact Sidebar 示例 - 固定在右侧的联系方式
 */

import { contactItems } from '../data';

export function ContactSidebar() {
  return (
    <div className="bg-card ring-border/60 fixed top-28 right-6 h-fit w-52 overflow-hidden rounded-xl shadow-sm ring-1">
      <div className="bg-primary text-primary-foreground px-4 py-3 text-center text-sm font-medium">
        在线客服
      </div>
      <div className="divide-border divide-y">
        {contactItems.map((item) => (
          <div
            key={item.label}
            className="hover:bg-accent cursor-pointer px-4 py-3 transition-colors"
          >
            <div className="text-muted-foreground mb-0.5 text-xs">{item.label}</div>
            <div className="text-foreground text-sm font-medium">{item.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
