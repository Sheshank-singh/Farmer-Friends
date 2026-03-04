"use client";

import type React from "react";
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Navigation } from "@/components/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Sprout, Sun, Map, Droplets, Calendar, Bug, CloudRain, Loader2, ArrowRight, Check, ChevronsUpDown, AlertTriangle } from "lucide-react";

const SUPPORTED_CROPS = [
  'Arecanut', 'Arhar/Tur', 'Bajra', 'Banana', 'Barley', 'Black pepper', 'Cardamom', 'Cashewnut',
  'Castor seed', 'Coconut ', 'Coriander', 'Cotton(lint)', 'Cowpea(Lobia)', 'Dry chillies', 'Garlic',
  'Ginger', 'Gram', 'Groundnut', 'Guar seed', 'Horse-gram', 'Jowar', 'Jute', 'Khesari', 'Linseed',
  'Maize', 'Masoor', 'Mesta', 'Moong(Green Gram)', 'Moth', 'Niger seed', 'Oilseeds total', 'Onion',
  'Other  Rabi pulses', 'Other Cereals', 'Other Kharif pulses', 'Other Summer Pulses',
  'Peas & beans (Pulses)', 'Potato', 'Ragi', 'Rapeseed &Mustard', 'Rice', 'Safflower', 'Sannhamp',
  'Sesamum', 'Small millets', 'Soyabean', 'Sugarcane', 'Sunflower', 'Sweet potato', 'Tapioca',
  'Tobacco', 'Turmeric', 'Urad', 'Wheat', 'other oilseeds'
];

const SUPPORTED_SEASONS = [
  'Whole Year ', 'Kharif ', 'Rabi ', 'Autumn ', 'Summer ', 'Winter   '
];

export default function FormPage() {
  const [formData, setFormData] = useState({
    Crop: "",
    Season: "",
    Area: "",
    Fertilizer: "",
    Crop_Year: new Date().getFullYear().toString(),
    Pesticide: "",
    Annual_Rainfall: "",
  });

  const [recommendation, setRecommendation] = useState<number | string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [riskProfile, setRiskProfile] = useState<{ score: number, level: string, color: string, bgColor: string, borderColor: string, reasons: string[] } | null>(null);

  const calculateRisk = (data: typeof formData) => {
    let riskScore = 0;
    const reasons: string[] = [];

    const area = parseFloat(data.Area) || 0;
    const fertilizer = parseFloat(data.Fertilizer) || 0;
    const pesticide = parseFloat(data.Pesticide) || 0;
    const rainfall = parseFloat(data.Annual_Rainfall) || 0;

    if (area <= 0) return { score: 0, level: "Unknown", color: "text-slate-500", bgColor: "bg-slate-100", borderColor: "border-slate-200", reasons: [] };

    // 1. Rainfall Context
    if (rainfall < 400) {
      if (['Rice', 'Sugarcane', 'Jute', 'Banana'].includes(data.Crop)) {
        riskScore += 45;
        reasons.push("Critical drought risk: Precipitation is far below the optimal requirement for this heavily water-dependent crop.");
      } else {
        riskScore += 25;
        reasons.push("Low rainfall detected. Ensure robust artificial irrigation systems are active to prevent yield loss.");
      }
    } else if (rainfall > 2000) {
      if (!['Rice', 'Sugarcane', 'Jute'].includes(data.Crop)) {
        riskScore += 35;
        reasons.push("Flood risk: Excessive rainfall may cause root rot or soil nutrient leaching for this crop profile.");
      }
    } else if (rainfall >= 400 && rainfall <= 1200) {
      reasons.push("Optimal rainfall range detected for generalized agricultural growth.");
    }

    // 2. Chemical usage vs Hectare (Sustainability)
    const fertPerHectare = fertilizer / area;
    const pestPerHectare = pesticide / area;

    if (fertPerHectare > 0.5) {
      riskScore += 25;
      reasons.push("Sustainability Warning: Fertilizer usage is exceptionally high relative to the plotted area, increasing risk of soil degradation and runoff.");
    } else if (fertPerHectare < 0.05) {
      riskScore += 15;
      reasons.push("Nutrient Deficiency: Fertilizer volume is exceptionally low, which introduces a risk of stunted vegetative growth.");
    }

    if (pestPerHectare > 0.1) {
      riskScore += 20;
      reasons.push("Ecological Warning: High pesticide density detected. This introduces risk of localized ecological distress or crop-burn.");
    }

    // Baseline inherent agricultural risk
    riskScore += 5;
    riskScore = Math.min(riskScore, 100);

    let level = "Low";
    let color = "text-green-600 dark:text-green-400";
    let bgColor = "bg-green-100/50 dark:bg-green-900/30";
    let borderColor = "border-green-200 dark:border-green-800/50";

    if (riskScore >= 60) {
      level = "High";
      color = "text-rose-600 dark:text-rose-400";
      bgColor = "bg-rose-100/50 dark:bg-rose-900/40";
      borderColor = "border-rose-300 dark:border-rose-800/60";
    } else if (riskScore >= 35) {
      level = "Moderate";
      color = "text-amber-600 dark:text-amber-400";
      bgColor = "bg-amber-100/50 dark:bg-amber-900/30";
      borderColor = "border-amber-300 dark:border-amber-800/50";
    }

    return { score: Math.round(riskScore), level, color, bgColor, borderColor, reasons };
  };

  // Custom Dropdown State
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [isSeasonDropdownOpen, setIsSeasonDropdownOpen] = useState(false);
  const [seasonSearchQuery, setSeasonSearchQuery] = useState("");
  const seasonDropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
      if (seasonDropdownRef.current && !seasonDropdownRef.current.contains(event.target as Node)) {
        setIsSeasonDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredCrops = SUPPORTED_CROPS.filter(crop =>
    crop.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredSeasons = SUPPORTED_SEASONS.filter(season =>
    season.toLowerCase().includes(seasonSearchQuery.toLowerCase())
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setRecommendation(null);
    setRiskProfile(null);
    setError(null);

    try {
      const response = await fetch("https://yamxxx1-BackendCropix.hf.space/predict_crop_yield/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          Crop: formData.Crop,
          Season: formData.Season,
          Area: parseFloat(formData.Area),
          Fertilizer: parseFloat(formData.Fertilizer),
          Crop_Year: parseInt(formData.Crop_Year),
          Pesticide: parseFloat(formData.Pesticide),
          Annual_Rainfall: parseFloat(formData.Annual_Rainfall),
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setRecommendation(data.predicted_yield);
      setRiskProfile(calculateRisk(formData));
    } catch (err: any) {
      console.error("Error fetching crop yield prediction:", err);
      setError("Unable to synthesize accurate yield data. Please check your inputs and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#021c16] transition-colors duration-300 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-full h-[500px] bg-gradient-to-b from-green-100/50 to-transparent dark:from-green-900/20 pointer-events-none" />
      <div className="absolute top-40 -left-40 w-96 h-96 bg-green-300/20 dark:bg-green-800/20 rounded-full blur-3xl pointer-events-none" />

      <Navigation />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">

        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <span className="px-3 py-1 rounded-full bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300 text-sm font-bold tracking-wider uppercase mb-4 inline-block">
            Production Forecast
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">
            Predict Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-500 dark:from-green-400 dark:to-emerald-300">Crop Yield</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Input historical data and environmental attributes to forecast agricultural output with precision machine learning.
          </p>
        </motion.div>

        {/* Input Form Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="glass-card shadow-xl hover:shadow-2xl transition-all duration-300 bg-white/70 dark:bg-[#022c22]/70 relative overflow-hidden border-green-200/50 dark:border-green-800/50">
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 dark:bg-green-400/5 rounded-bl-full pointer-events-none" />

            <CardHeader className="border-b border-green-100/50 dark:border-green-800/30 bg-green-50/50 dark:bg-green-900/10">
              <CardTitle className="text-2xl text-slate-800 dark:text-white font-bold flex items-center gap-2">
                <Sprout className="w-6 h-6 text-green-600 dark:text-green-400" />
                Farm Parameters
              </CardTitle>
              <CardDescription className="text-slate-600 dark:text-slate-300">
                Detailed inputs yield the most accurate predictions.
              </CardDescription>
            </CardHeader>

            <CardContent className="p-6 md:p-8">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">

                  {/* Crop Identifiers */}
                  <div className="space-y-6">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-green-700 dark:text-green-400 border-b border-green-100 dark:border-green-800/50 pb-2">Target Overview</h3>

                    <div className="space-y-2 relative" ref={dropdownRef}>
                      <div className="flex justify-between items-center">
                        <Label htmlFor="Crop" className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                          <Sprout className="w-4 h-4 text-green-500" /> Target Crop
                        </Label>
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-400">
                          {SUPPORTED_CROPS.length} Supported Crops
                        </span>
                      </div>

                      <div className="relative">
                        <div
                          className="flex h-10 w-full items-center justify-between rounded-md border border-slate-200 bg-white/50 dark:bg-[#011c16]/50 dark:border-green-800/40 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 cursor-pointer focus:outline-none focus:ring-2 focus:ring-green-500"
                          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                          tabIndex={0}
                        >
                          <span className={formData.Crop ? "" : "text-slate-500"}>
                            {formData.Crop || "Select a tracked crop..."}
                          </span>
                          <ChevronsUpDown className="h-4 w-4 opacity-50" />
                        </div>

                        <AnimatePresence>
                          {isDropdownOpen && (
                            <motion.div
                              initial={{ opacity: 0, y: -5 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -5 }}
                              className="absolute z-50 mt-1 w-full rounded-md border border-slate-200 bg-white dark:bg-[#01261d] dark:border-green-800/40 shadow-lg overflow-hidden"
                            >
                              <div className="p-2 border-b border-slate-100 dark:border-green-800/30">
                                <Input
                                  placeholder="Search crops..."
                                  value={searchQuery}
                                  onChange={(e) => setSearchQuery(e.target.value)}
                                  className="h-8 text-sm bg-slate-50 dark:bg-[#011c16]/50 border-none focus-visible:ring-1 focus-visible:ring-green-500"
                                  onClick={(e) => e.stopPropagation()}
                                />
                              </div>
                              {/* 5 items visible roughly corresponds to max-h-48 (12rem / 36px per item) */}
                              <div className="max-h-48 overflow-y-auto py-1 scrollbar-thin scrollbar-thumb-green-200 dark:scrollbar-thumb-green-800">
                                {filteredCrops.length > 0 ? (
                                  filteredCrops.map((crop) => (
                                    <div
                                      key={crop}
                                      className={`relative flex w-full cursor-pointer select-none items-center rounded-sm py-2 pl-8 pr-2 text-sm outline-none hover:bg-green-50 dark:hover:bg-green-900/40 transition-colors ${formData.Crop === crop ? 'bg-green-50 dark:bg-green-900/40 font-medium text-green-700 dark:text-green-300' : 'text-slate-700 dark:text-slate-300'}`}
                                      onClick={() => {
                                        setFormData((prev) => ({ ...prev, Crop: crop }));
                                        setIsDropdownOpen(false);
                                        setSearchQuery("");
                                      }}
                                    >
                                      {formData.Crop === crop && (
                                        <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
                                          <Check className="h-4 w-4 text-green-600 dark:text-green-400" />
                                        </span>
                                      )}
                                      {crop}
                                    </div>
                                  ))
                                ) : (
                                  <div className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
                                    No crops found.
                                  </div>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 ml-1">
                        Model is able to predict yield for {SUPPORTED_CROPS.length} specific crops.
                      </p>
                    </div>

                    <div className="space-y-2 relative" ref={seasonDropdownRef}>
                      <div className="flex justify-between items-center">
                        <Label htmlFor="Season" className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                          <Sun className="w-4 h-4 text-amber-500" /> Growing Season
                        </Label>
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-400">
                          {SUPPORTED_SEASONS.length} Seasons
                        </span>
                      </div>

                      <div className="relative">
                        <div
                          className="flex h-10 w-full items-center justify-between rounded-md border border-slate-200 bg-white/50 dark:bg-[#011c16]/50 dark:border-green-800/40 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-500"
                          onClick={() => setIsSeasonDropdownOpen(!isSeasonDropdownOpen)}
                          tabIndex={0}
                        >
                          <span className={formData.Season ? "" : "text-slate-500"}>
                            {formData.Season || "Select a season..."}
                          </span>
                          <ChevronsUpDown className="h-4 w-4 opacity-50" />
                        </div>

                        <AnimatePresence>
                          {isSeasonDropdownOpen && (
                            <motion.div
                              initial={{ opacity: 0, y: -5 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -5 }}
                              className="absolute z-50 mt-1 w-full rounded-md border border-slate-200 bg-white dark:bg-[#01261d] dark:border-green-800/40 shadow-lg overflow-hidden"
                            >
                              <div className="p-2 border-b border-slate-100 dark:border-green-800/30">
                                <Input
                                  placeholder="Search seasons..."
                                  value={seasonSearchQuery}
                                  onChange={(e) => setSeasonSearchQuery(e.target.value)}
                                  className="h-8 text-sm bg-slate-50 dark:bg-[#011c16]/50 border-none focus-visible:ring-1 focus-visible:ring-amber-500"
                                  onClick={(e) => e.stopPropagation()}
                                />
                              </div>
                              <div className="max-h-48 overflow-y-auto py-1 scrollbar-thin scrollbar-thumb-amber-200 dark:scrollbar-thumb-amber-800">
                                {filteredSeasons.length > 0 ? (
                                  filteredSeasons.map((season) => (
                                    <div
                                      key={season}
                                      className={`relative flex w-full cursor-pointer select-none items-center rounded-sm py-2 pl-8 pr-2 text-sm outline-none hover:bg-amber-50 dark:hover:bg-amber-900/40 transition-colors ${formData.Season === season ? 'bg-amber-50 dark:bg-amber-900/40 font-medium text-amber-700 dark:text-amber-300' : 'text-slate-700 dark:text-slate-300'}`}
                                      onClick={() => {
                                        setFormData((prev) => ({ ...prev, Season: season }));
                                        setIsSeasonDropdownOpen(false);
                                        setSeasonSearchQuery("");
                                      }}
                                    >
                                      {formData.Season === season && (
                                        <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
                                          <Check className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                                        </span>
                                      )}
                                      {season}
                                    </div>
                                  ))
                                ) : (
                                  <div className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
                                    No seasons found.
                                  </div>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="Crop_Year" className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-indigo-400" /> Production Year
                      </Label>
                      <Input
                        id="Crop_Year"
                        type="number"
                        min="1950"
                        max="2100"
                        placeholder="2024"
                        value={formData.Crop_Year}
                        onChange={handleInputChange}
                        className="bg-white/50 dark:bg-[#011c16]/50 border-slate-200 dark:border-green-800/40 focus:ring-green-500"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="Area" className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                        <Map className="w-4 h-4 text-emerald-500" /> Total Area Evaluated
                        <span className="text-xs font-normal text-slate-500 ml-auto">(Hectares)</span>
                      </Label>
                      <Input
                        id="Area"
                        type="number"
                        step="0.01"
                        min="0"
                        placeholder="e.g. 50"
                        value={formData.Area}
                        onChange={handleInputChange}
                        className="bg-white/50 dark:bg-[#011c16]/50 border-slate-200 dark:border-green-800/40 focus:ring-green-500"
                        required
                      />
                    </div>
                  </div>

                  {/* Environmental Identifiers */}
                  <div className="space-y-6">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-green-700 dark:text-green-400 border-b border-green-100 dark:border-green-800/50 pb-2">Environmental Inputs</h3>

                    <div className="space-y-2">
                      <Label htmlFor="Fertilizer" className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                        <Droplets className="w-4 h-4 text-blue-400" /> Fertilizer Utilized
                        <span className="text-xs font-normal text-slate-500 ml-auto">(Tonnes)</span>
                      </Label>
                      <Input
                        id="Fertilizer"
                        type="number"
                        step="0.01"
                        min="0"
                        placeholder="e.g. 1.2"
                        value={formData.Fertilizer}
                        onChange={handleInputChange}
                        className="bg-white/50 dark:bg-[#011c16]/50 border-slate-200 dark:border-green-800/40 focus:ring-green-500"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="Pesticide" className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                        <Bug className="w-4 h-4 text-rose-400" /> Pesticide Distributed
                        <span className="text-xs font-normal text-slate-500 ml-auto">(Tonnes)</span>
                      </Label>
                      <Input
                        id="Pesticide"
                        type="number"
                        step="0.01"
                        min="0"
                        placeholder="e.g. 0.4"
                        value={formData.Pesticide}
                        onChange={handleInputChange}
                        className="bg-white/50 dark:bg-[#011c16]/50 border-slate-200 dark:border-green-800/40 focus:ring-green-500"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="Annual_Rainfall" className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                        <CloudRain className="w-4 h-4 text-cyan-500" /> Annual Rainfall Average
                        <span className="text-xs font-normal text-slate-500 ml-auto">(mm)</span>
                      </Label>
                      <Input
                        id="Annual_Rainfall"
                        type="number"
                        step="0.1"
                        min="0"
                        placeholder="e.g. 800"
                        value={formData.Annual_Rainfall}
                        onChange={handleInputChange}
                        className="bg-white/50 dark:bg-[#011c16]/50 border-slate-200 dark:border-green-800/40 focus:ring-green-500"
                        required
                      />
                    </div>
                  </div>

                </div>

                <div className="pt-4">
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full h-14 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white text-lg font-bold rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)] transition-all duration-300 border-none group"
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center gap-3">
                        <Loader2 className="w-6 h-6 animate-spin" />
                        <span>Calculating Yield Capacity...</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center gap-2">
                        Calculate Target Production Yield
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </motion.div>

        {/* Results / Error Area */}
        <AnimatePresence mode="wait">
          {error && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="mt-8 p-5 bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 rounded-r-xl shadow-sm"
            >
              <h4 className="text-red-800 dark:text-red-400 font-bold mb-1">Calculation Error</h4>
              <p className="text-red-700 dark:text-red-300 text-sm">{error}</p>
            </motion.div>
          )}

          {recommendation !== null && !error && (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, type: "spring" }}
            >
              <Card className="mt-8 border border-green-200 dark:border-green-800 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/40 dark:to-emerald-900/20 shadow-xl overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-green-400/20 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-400/20 rounded-full blur-3xl pointer-events-none" />

                <CardContent className="pt-8 pb-10 relative z-10">
                  <div className="text-center mb-8">
                    <p className="text-sm font-bold uppercase tracking-widest text-green-700 dark:text-green-400 mb-4">
                      Machine Learning Prediction Formulated
                    </p>

                    <div className="flex justify-center items-center flex-col my-6">
                      <span className="text-6xl sm:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-emerald-600 dark:from-green-400 dark:to-emerald-300 drop-shadow-sm mb-2 tabular-nums">
                        {typeof recommendation === 'number' ? recommendation.toLocaleString(undefined, { maximumFractionDigits: 2 }) : recommendation}
                      </span>
                      <span className="text-xl font-bold text-green-800 dark:text-green-300">
                        Tonnes
                      </span>
                    </div>

                    <p className="text-green-800/80 dark:text-green-200/80 text-base max-w-lg mx-auto">
                      Based on the historically trained models considering your {formData.Area} hectares of area and {formData.Annual_Rainfall}mm of rainfall footprint, this is the optimal threshold you should expect to harvest.
                    </p>
                  </div>

                  {riskProfile && (
                    <div className={`mt-8 mb-8 p-6 rounded-2xl border ${riskProfile.borderColor} ${riskProfile.bgColor} backdrop-blur-sm max-w-2xl mx-auto shadow-sm`}>
                      <div className="flex items-center gap-3 mb-4 border-b border-black/5 dark:border-white/10 pb-4">
                        <AlertTriangle className={`w-6 h-6 ${riskProfile.color}`} />
                        <h4 className="text-lg font-bold text-slate-800 dark:text-slate-100 tracking-tight">
                          Decision Support & Risk Profile
                        </h4>
                        <span className={`ml-auto px-3 py-1 rounded-full text-sm font-extrabold bg-white/60 dark:bg-black/40 shadow-sm ${riskProfile.color}`}>
                          {riskProfile.level} Risk ({riskProfile.score}/100)
                        </span>
                      </div>

                      <ul className="space-y-3">
                        {riskProfile.reasons.map((reason, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                            <span className={`mt-1 h-1.5 w-1.5 rounded-full flex-shrink-0 bg-current opacity-70 ${riskProfile.color}`} />
                            <span>{reason}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="text-center">
                    <Button
                      onClick={() => {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                        setTimeout(() => {
                          setRecommendation(null);
                          setRiskProfile(null);
                        }, 300);
                      }}
                      variant="outline"
                      className="border-green-600 text-green-700 dark:text-green-300 dark:border-green-500 hover:bg-green-600 hover:text-white dark:hover:bg-green-600 dark:hover:text-white transition-colors bg-white/50 dark:bg-transparent backdrop-blur-sm"
                    >
                      Reset Evaluator
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

      </main>
    </div>
  );
}
