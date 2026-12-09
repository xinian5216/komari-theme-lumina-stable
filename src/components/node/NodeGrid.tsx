import { Spinner } from "@/components/ui/Spinner";
import { useAuth } from "@/hooks/useAuth";
import { useVisibleNodeUuids } from "@/hooks/useNode";
import { useHomepagePingOverview } from "@/hooks/usePingMini";
import { usePublicConfig } from "@/hooks/usePublicConfig";
import { NodeCard } from "./NodeCard";

export function NodeGrid() {
  const uuids = useVisibleNodeUuids();
  const { data: config } = usePublicConfig();
  const { data: me, isPending: authPending } = useAuth();
  useHomepagePingOverview();

  if (uuids.length === 0) {
    if (config?.private_site && !me?.logged_in) {
      if (authPending) {
        return (
          <div className="flex h-[40vh] items-center justify-center">
            <Spinner size={24} />
          </div>
        );
      }

      return (
        <div className="flex h-[40vh] flex-col items-center justify-center gap-2 text-center">
          <span className="text-[15px] font-semibold text-[var(--text-primary)]">
            当前为私有站点
          </span>
          <span className="text-[12px] text-[var(--text-secondary)]">
            请前往管理后台登录后查看节点状态
          </span>
          <a
            href="/admin"
            className="control-button mt-2 px-4 py-2 text-[13px] font-medium"
          >
            前往后台登录
          </a>
        </div>
      );
    }

    return (
      <div className="flex h-[40vh] flex-col items-center justify-center gap-2 text-[var(--text-tertiary)]">
        <span className="text-[15px]">尚未连接到任何节点</span>
        <span className="text-[12px]">等待后端推送或前往管理后台添加</span>
      </div>
    );
  }

  return (
    <div
      className="grid gap-4 xl:gap-5"
      style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 360px), 1fr))" }}
    >
      {uuids.map((uuid) => (
        <div key={uuid}>
          <NodeCard uuid={uuid} />
        </div>
      ))}
    </div>
  );
}
