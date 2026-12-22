import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { Note, Page, Panel, Row } from "@/components/home/ui";
import { useBackendStatus } from "@/hooks/use-backend-status";
import { irisApi } from "@/lib/iris-api";

/** Phones reach IRIS over Tailscale, the user's own private network. */
const DevicesPage = () => {
  const { online } = useBackendStatus();
  const network = useQuery({ queryKey: ["iris", "network"], queryFn: irisApi.getNetworkStatus, enabled: online, refetchInterval: 60_000, retry: false });
  const [copied, setCopied] = useState("");
  const [starting, setStarting] = useState(false);
  const [failed, setFailed] = useState("");

  const data = network.data;
  const urls = data?.urls ?? {};
  // The Tailscale address, so that the phone can reach IRIS from anywhere
  const chat = urls.widget_tailscale ?? urls.widget_magicdns ?? urls.chat ?? "";
  const home = urls.tailscale_magicdns ?? urls.launcher ?? "";

  const copy = (url: string) => navigator.clipboard.writeText(url)
    .then(() => { setCopied(url); setTimeout(() => setCopied(""), 2000); })
    .catch(() => toast.error("The link could not be copied."));

  const start = async () => {
    setStarting(true); setFailed("");
    try {
      const r = await irisApi.startTailscale();
      if (!r.started) setFailed(`Tailscale did not start: ${r.error ?? "no reason given"}`);
      await network.refetch();
    } catch (e) {
      setFailed(`Tailscale did not start: ${(e as Error).message}`);
    } finally {
      setStarting(false);
    }
  };

  const again = <button type="button" className="ih-two" disabled={!online || network.isFetching} onClick={() => void network.refetch()}>{network.isFetching ? "Looking…" : "Look again"}</button>;
  const lead = "Your phone and this computer talk over your own private network. Nobody else can join, and the way between them is encrypted.";
  const open = (url: string) => (
    <div className="end">
      <button type="button" className="ih-two" onClick={() => void copy(url)}>{copied === url ? "Copied" : "Copy link"}</button>
    </div>
  );

  return (
    <Page title="IRIS on your phone" lead={lead} action={again}>
      {!online && <Panel><Row title="IRIS does not run." text="Your phone link appears here when it runs." /></Panel>}
      {online && network.isError && <Note kind="bad">The network could not be read: {(network.error as Error).message}</Note>}
      {data && !data.tailscale.connected && (
        <Panel>
          {data._detected_state === "stopped" ? (
            <Row title="Tailscale is installed, but it does not run." text="Start it, and your phone can reach IRIS.">
              <button type="button" className="ih-go" disabled={starting} onClick={() => void start()}>{starting ? "Starting…" : "Start Tailscale"}</button>
            </Row>
          ) : data._detected_state === "not_connected" ? (
            <Row title="This computer is not signed in to Tailscale." text="Open the Tailscale app and sign in. Then press “Look again”." />
          ) : (
            <Row title="First, install Tailscale on this computer." text="It makes the private network between your devices.">
              <a className="ih-go" href="https://tailscale.com/download" target="_blank" rel="noopener noreferrer">Get Tailscale</a>
            </Row>
          )}
        </Panel>
      )}
      {failed && <Note kind="bad">{failed}</Note>}
      {data?.tailscale.connected && (
        <>
          <Panel>
            <div className="ih-phone">
              {chat && <img src={irisApi.getQRCodeUrl(chat)} alt="Code that opens the chat with IRIS on your phone" />}
              <ol>
                <li><b>Install Tailscale on your phone</b>Sign in with the same account as here.</li>
                <li><b>Scan this code</b>The chat with IRIS opens in your phone’s browser.</li>
                <li><b>Add it to your home screen</b>Then it opens like an app.</li>
              </ol>
            </div>
            <Row title="Chat with IRIS" text={chat}>{open(chat)}</Row>
            {home && <Row title="IRIS Home" text={home}>{open(home)}</Row>}
          </Panel>
          <h2>This computer</h2>
          <Panel>
            <Row title={data.tailscale.machine_name || "Name not known"} text={data.tailscale.tailnet_name || undefined}>
              {data.tailscale.ip && <code>{data.tailscale.ip}</code>}
            </Row>
          </Panel>
        </>
      )}
    </Page>
  );
};

export default DevicesPage;
