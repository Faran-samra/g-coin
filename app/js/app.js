// // Import vendor jQuery plugin example
// import '~/app/libs/mmenu/dist/mmenu.js'
import Glide from "@glidejs/glide";
import simplyCountdown from "simplycountdown.js";
import GLightbox from "glightbox";

const API_URL =
  "https://explorer.playblock.io/api/v2/tokens/0xC3B539972C522d883aaA904aAAdcfE69A2d9F26B";
const RPC_URL = "https://rpc.playblock.io";
const CONTRACT_ADDRESS = "0xC3B539972C522d883aaA904aAAdcfE69A2d9F26B";
const INITIAL_PRICE = 0.00001;

const ABI = [
  "function totalSold() view returns (uint256)",
  "function totalSupply() view returns (uint256)",
  "function currentPrice() view returns (uint256)",
  "function PRICE_SCALE() view returns (uint256)",
  "function decimals() view pure returns (uint8)",
];

async function fetchFromAPI() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("API error");
    return await res.json();
  } catch (err) {
    console.error("API fetch error:", err);
    return null;
  }
}

async function fetchFromContract() {
  try {
    const provider = new ethers.providers.JsonRpcProvider(RPC_URL);
    const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, provider);
    const [sold, supply, priceRaw, decimals, priceScale] = await Promise.all([
      contract.totalSold(),
      contract.totalSupply(),
      contract.currentPrice(),
      contract.decimals(),
      contract.PRICE_SCALE(),
    ]);

    const soldFmt = Number(ethers.utils.formatUnits(sold, decimals));
    const supplyFmt = Number(ethers.utils.formatUnits(supply, decimals));

    let price = 0;
    try {
      const pr = Number(priceRaw.toString());
      const ps = Number(priceScale.toString());
      price = ps ? pr / ps : 0;
    } catch (e) {
      price = Number(ethers.utils.formatUnits(priceRaw, decimals));
    }

    const growth = (((price - INITIAL_PRICE) / INITIAL_PRICE) * 100).toFixed(2);

    return { soldFmt, supplyFmt, price, growth };
  } catch (err) {
    console.error("Contract fetch error:", err);
    return null;
  }
}

async function updateStats() {
  try {
    const [apiData, contractData] = await Promise.all([
      fetchFromAPI(),
      fetchFromContract(),
    ]);
    // Holders from API
    if (apiData && apiData.holders_count) {
      const holdersElements = document.querySelectorAll(".stat-holders");
      holdersElements.forEach((element) => {
        element.innerText = Number(apiData.holders_count).toLocaleString();
      });
    }

    // Contract data
    if (contractData) {
      const soldElements = document.querySelectorAll(".stat-sold");

      const totalSold = contractData.soldFmt;

      soldElements.forEach((element) => {
        element.innerText =
          totalSold >= 1e12
            ? (totalSold / 1e12).toFixed(2) + "T"
            : totalSold >= 1e9
            ? (totalSold / 1e9).toFixed(2) + "B"
            : totalSold >= 1e6
            ? (totalSold / 1e6).toFixed(2) + "M"
            : totalSold >= 1e3
            ? (totalSold / 1e3).toFixed(2) + "K"
            : totalSold.toFixed(2);
      });

      const growthElements = document.querySelectorAll(".stat-growth");
      growthElements.forEach((element) => {
        element.innerText =
          (isFinite(contractData.growth) ? contractData.growth : "0.00") + "%";
      });

      const mcap = contractData.supplyFmt * contractData.price;
      const mcapElements = document.querySelectorAll(".stat-mcap");
      mcapElements.forEach((element) => {
        element.innerText =
          "$" +
          (mcap >= 1e12
            ? (mcap / 1e12).toFixed(2) + "T"
            : mcap >= 1e9
            ? (mcap / 1e9).toFixed(2) + "B"
            : mcap >= 1e6
            ? (mcap / 1e6).toFixed(2) + "M"
            : mcap >= 1e3
            ? (mcap / 1e3).toFixed(2) + "K"
            : mcap.toFixed(2));
      });
    }
  } catch (err) {
    console.error("Error updating stats:", err);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Custom JS

  const glide = new Glide(".glide", {
    type: "carousel",
    perView: 1,
    autoplay: 5000,
    hoverpause: true,
  });

  glide.mount();

  function updateHeight() {
    const activeSlide = document.querySelector(".glide__slide--active");
    const glideTrack = document.querySelector(".glide__track");
    if (activeSlide && glideTrack) {
      glideTrack.style.height = activeSlide.offsetHeight + "px";
    }
  }

  glide.on(["mount.after", "run.after"], updateHeight);

  // Execute updateHeight on window resize
  window.addEventListener("resize", updateHeight);

  simplyCountdown(".timer", {
    year: 2025,
    month: 8,
    day: 16,
  });
  setTimeout(() => {
    updateHeight();
  }, 1000);

  updateStats();
  setInterval(updateStats, 30000);

  const lightbox = GLightbox({ selector: '.glightbox' });
});
