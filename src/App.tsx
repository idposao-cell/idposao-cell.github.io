import { Dispatch, SetStateAction, useEffect, useMemo, useState } from "react";
import "./App.css";
import { Chains, Session, SessionKit } from "@wharfkit/session";
import { WalletPluginAnchor } from "@wharfkit/wallet-plugin-anchor";
import { WalletPluginCloudWallet } from "@wharfkit/wallet-plugin-cloudwallet";
import { APIClient } from "@wharfkit/antelope";
import WebRenderer from "@wharfkit/web-renderer";

import FAQ from "./Components/FAQs";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Features from "./Components/Features";
import Important from "./Components/About";

// ===== CONFIG =====
const WAX_RPC = "https://api.waxsweden.org";
const CONTRACT = "rentcpuwax11";

const rpc = new APIClient({ url: WAX_RPC });

const sessionKit = new SessionKit({
  appName: "WAX CPU RENT",
  chains: [Chains.WAX],
  ui: new WebRenderer(),
  walletPlugins: [new WalletPluginAnchor(), new WalletPluginCloudWallet()],
});

function App() {
  const SEND_OPTIONS = useMemo(
    () => ({
      self: "Stake To Self",
      other: "Stake To User",
      deposit: "Deposit",
      update: "Update Balance",
      withdraw: "Withdraw",
    }),
    []
  );

  const [session, setSession]: [
    Session | undefined,
    Dispatch<SetStateAction<Session | undefined>>
  ] = useState();

  const [sendOption, setSendOption] = useState(SEND_OPTIONS.self);
  const [numberOfDaysOption] = useState(3);

  const [amountToSend, setAmountToSend] = useState(1);
  const [amountToBeStaked, setAmountToBeStaked] = useState(0);
  const [accountToStake, setAccountToStake] = useState("");

  const [response, setResponse] = useState<any>({});
  const [totalWax, setTotalWax] = useState(0);
  const [freeWax, setFreeWax] = useState("0");
  const [waxBalance, setWaxBalance] = useState("");

  // restore session
  useEffect(() => {
    sessionKit.restore().then((restored) => setSession(restored));
  }, []);

  // fetch tables периодично
  useEffect(() => {
    const interval = setInterval(async () => {
      const config = await rpc.v1.chain.get_table_rows({
        json: true,
        code: CONTRACT,
        scope: CONTRACT,
        table: "config",
        limit: 1,
      });

      const deposits = await rpc.v1.chain.get_table_rows({
        json: true,
        code: CONTRACT,
        scope: CONTRACT,
        table: "deposits",
        limit: 1000,
      });

      setResponse({ config, deposits });
    }, 50000);

    return () => clearInterval(interval);
  }, []);

  // пресметка stake + UI вредности
  useEffect(() => {
    if (!response?.config) return;

    const row = response.config.rows?.[0];
    if (!row) return;

    const tw = parseFloat(row.total_wax);
    const cl = parseFloat(row.current_loaned);
    const ex = parseFloat(row.exponent);
    const mdf = parseFloat(row.multi_day_fee);

    setTotalWax(tw);
    setFreeWax(tw - cl + " WAX");

    let multiplier = Math.pow(1 - cl / tw, ex) * 850;
    if (!Number.isFinite(multiplier) || multiplier < 200) multiplier = 200;

    const total =
      multiplier *
      (1 - mdf * (numberOfDaysOption - 1)) *
      (amountToSend / numberOfDaysOption);

    setAmountToBeStaked(total);

    // deposits се читаат, ама моментално не ги прикажуваме во UI
    if (session) {
      const dep = response.deposits?.rows?.find(
        (r: any) => r.account === session.actor
      );
      void dep;
    }
  }, [response, amountToSend, numberOfDaysOption, session]);

  async function login() {
    const res = await sessionKit.login();
    setSession(res.session);
    await getAcctBalance(res.session);
  }

  async function logout() {
    sessionKit.logout(session);
    setSession(undefined);
  }

  async function getAcctBalance(s?: Session) {
    const active = s ?? session;
    if (!active) return;
    const acc = await active.client.v1.chain.get_account(active.actor);
    setWaxBalance(String(acc.core_liquid_balance));
  }

  // TRANSFER кон contract (rentcpuwax11)
  const transfer = async (memo: string) => {
    if (!session) return;

    await session.transact(
      {
        action: {
          account: "eosio.token",
          name: "transfer",
          authorization: [session.permissionLevel],
          data: {
            from: session.actor,
            to: CONTRACT,
            quantity: parseFloat(String(amountToSend)).toFixed(8) + " WAX",
            memo,
          },
        },
      },
      { broadcast: true, expireSeconds: 300 }
    );

    await getAcctBalance();
    setAmountToSend(1);
    setAmountToBeStaked(0);
    setAccountToStake("");
  };

  const ACTIONS: Record<string, () => Promise<void>> = {
    [SEND_OPTIONS.self]: async () => transfer(String(numberOfDaysOption)),
    [SEND_OPTIONS.other]: async () =>
      transfer("USER:" + accountToStake + "," + numberOfDaysOption),
    [SEND_OPTIONS.deposit]: async () => transfer("Deposit"),

    [SEND_OPTIONS.update]: async () => {
      if (!session) return;
      await session.transact(
        {
          action: {
            account: CONTRACT,
            name: "updatebalance",
            authorization: [session.permissionLevel],
            data: { username: session.actor },
          },
        },
        { broadcast: true, expireSeconds: 300 }
      );
    },

    [SEND_OPTIONS.withdraw]: async () => {
      if (!session) return;
      await session.transact(
        {
          action: {
            account: CONTRACT,
            name: "withdraw",
            authorization: [session.permissionLevel],
            data: {
              username: session.actor,
              amount: parseFloat(String(amountToSend)).toFixed(8) + " WAX",
            },
          },
        },
        { broadcast: true, expireSeconds: 300 }
      );
      await getAcctBalance();
    },
  };

  return (
    <div className="App">
      <Navbar login={login} logout={logout} session={session} />
      <Hero login={login} session={session} />

      <div>
        Total WAX: {totalWax}
        <p style={{ color: "red" }}>Available: {freeWax}</p>
      </div>

      {session && (
        <>
          <p>
            {String(session.actor)}
            <br />
            Balance: {waxBalance}
          </p>

          <select
            className="form-select form-select-lg mb-3"
            value={sendOption}
            onChange={(e) => setSendOption(e.target.value)}
          >
            {Object.values(SEND_OPTIONS).map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>

          <br />

          <div style={{ marginBottom: 10 }}>
            <input
              style={{ width: 120 }}
              type="number"
              value={amountToSend}
              onChange={(e) => setAmountToSend(parseFloat(e.target.value))}
            />{" "}
            WAX
          </div>

          {sendOption === SEND_OPTIONS.other && (
            <div style={{ marginBottom: 10 }}>
              <input
                style={{ width: 200 }}
                placeholder="account.wam"
                value={accountToStake}
                onChange={(e) => setAccountToStake(e.target.value)}
              />
            </div>
          )}

          <p>Estimated CPU: {amountToBeStaked.toLocaleString()} WAX</p>

          <button
            className="btn btn-primary"
            onClick={() => ACTIONS[sendOption]?.()}
          >
            {sendOption}
          </button>
        </>
      )}

      <Important />
      <Features />
      <FAQ />
    </div>
  );
}

export default App;
