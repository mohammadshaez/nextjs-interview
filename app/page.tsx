"use client";
import Image from "next/image";
import "./globals.css";
import { useState } from "react";
import NativeSlider from "../comps/NativeSlider";
import RoudedButton from "../comps/RoundedButton";
import BarChart from "../comps/BarChart";

export default function Home() {
  const [sliderDepositAmount, setSliderDepositAmount] = useState(10000);
  const [sliderRateOfReturn, setSliderRateOfReturn] = useState(5);
  const [sliderTimePeriod, setSliderTimePeriod] = useState(1);
  const interestPayoutOptions = [
    "Monthly",
    "Quarterly",
    "Half-Yearly",
    "Yearly",
  ];
  const [selectedinterestPayout, setSelectedinterestPayout] =
    useState("Monthly");

  const [maturityAmount, setMaturityAmount] = useState(0);
  const [interestEarned, setInterestEarned] = useState(0);

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="text-sm lg:flex h-full w-full">
        {/* left */}
        <div className="bg-white max-w-full w-1/2 items-center justify-between font-mono text-sm p-5">
          <div>
            <h1 className="text-4xl text-[#a08569]">FD Calculator</h1>
            <h5>Calculate your Fixed Deposit returns</h5>
          </div>
          <div className="flex justify-between w-full">
            <h3 className="text-2xl text-[#a08569]">Deposit Amount</h3>
            <div className="rounded-lg bg-slate-500 p-4 text-white  ">
              {sliderDepositAmount}
            </div>
          </div>
          <NativeSlider
            value={sliderDepositAmount}
            setValue={setSliderDepositAmount}
            min={0}
            max={100000}
          />

          {/* Rate of Return */}
          <div>
            <div className="flex justify-between w-full">
              <h3 className="text-2xl text-[#a08569]">Rate of return</h3>
              <div className="rounded-lg bg-slate-500 p-4 text-white">
                {sliderRateOfReturn}%
              </div>
            </div>
            <NativeSlider
              value={sliderRateOfReturn}
              setValue={setSliderRateOfReturn}
              min={0}
              max={20}
            />
          </div>

          {/* Interest payout  */}
          <div className="flex justify-between my-5">
            <h3 className="text-2xl text-[#a08569]">Interest Payout</h3>
            <div className="flex gap-2">
              {interestPayoutOptions.map((payout) => (
                <RoudedButton
                  key={payout}
                  text={payout}
                  onClick={() => setSelectedinterestPayout(payout)}
                  active={selectedinterestPayout === payout}
                ></RoudedButton>
              ))}
            </div>
          </div>

          {/* Time period */}
          <div>
            <div className="flex justify-between w-full">
              <h3 className="text-2xl text-[#a08569]">Time period (years)</h3>
              <div className="rounded-lg bg-slate-500 p-4 text-white">
                {sliderTimePeriod}
              </div>
            </div>
            <NativeSlider
              value={sliderTimePeriod}
              setValue={setSliderTimePeriod}
              min={0}
              max={30}
            />
          </div>
          <div>
            <RoudedButton
              text="Calculate"
              onClick={() => {
                // Calculate maturity amount and interest earned
                const principal = sliderDepositAmount;
                const rate = sliderRateOfReturn / 100;
                const time = sliderTimePeriod;
                // const maturity = principal * Math.pow(1 + rate, time);
                const interestPayoutFactor =
                  selectedinterestPayout === "Monthly"
                    ? 12
                    : selectedinterestPayout === "Quarterly"
                      ? 4
                      : selectedinterestPayout === "Half-Yearly"
                        ? 2
                        : 1;
                const maturityWithPayout =
                  principal *
                  Math.pow(
                    1 + rate / interestPayoutFactor,
                    interestPayoutFactor * time,
                  );
                setMaturityAmount(maturityWithPayout);
                setInterestEarned(maturityWithPayout - principal);
              }}
            />
          </div>
        </div>
        {/* right */}

        <div className="bg-[#a08569] text-white z-10 max-w-full w-1/2 justify-start font-mono text-sm lg:flex flex-col">
          <div className="flex justify-start  gap-2 p-5">
            <div>
              <p
                className="
              text-2xl"
              >
                Maturity Amount:
              </p>
              <p className="text-4xl">${maturityAmount.toFixed(2)}</p>
            </div>
            <div className="ml-10">
              <p className="text-2xl">Interest Earned:</p>
              <p className="text-4xl">${interestEarned.toFixed(2)}</p>
            </div>
          </div>
          <div className="flex justify-center items-center mt-5 w-full">
            <BarChart />
          </div>
        </div>
      </div>
    </main>
  );
}
