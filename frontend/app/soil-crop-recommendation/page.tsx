"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Navigation } from "@/components/navigation";
import { motion } from "framer-motion";
import { Upload, ImageIcon, Loader2 } from "lucide-react";
import * as tf from "@tensorflow/tfjs";
import { labels } from "@/lib/pixsoil-labels";
import { soil_properties } from "@/lib/soil_properties";
import { plants } from "@/lib/plants";

export default function SoilCropRecommendationPage() {
  const [formData, setFormData] = useState({
    N: "",
    P: "",
    K: "",
    temperature: "",
    humidity: "",
    ph: "",
    rainfall: "",
  });

  // Traditional form state
  const [recommendation, setRecommendation] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Image Upload state
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [classifying, setClassifying] = useState(false);
  const [prediction, setPrediction] = useState<{ type: string; confidence: number } | null>(null);
  const [notRecognized, setNotRecognized] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setRecommendation(null);

    try {
      const response = await fetch("https://yamxxx1-BackendCropix.hf.space/recommend_soil_crop/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          N: parseFloat(formData.N),
          P: parseFloat(formData.P),
          K: parseFloat(formData.K),
          temperature: parseFloat(formData.temperature),
          humidity: parseFloat(formData.humidity),
          ph: parseFloat(formData.ph),
          rainfall: parseFloat(formData.rainfall),
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setRecommendation(data.recommended_crop);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Image Predition Logic
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImageFile(file);
    const objectUrl = URL.createObjectURL(file);
    setImageSrc(objectUrl);

    // Auto-predict on upload
    const img = document.createElement("img");
    img.width = 256;
    img.height = 256;
    img.src = objectUrl;
    img.onload = () => predictImage(img);
  };

  const predictImage = async (img: HTMLImageElement) => {
    setClassifying(true);
    setNotRecognized(false);
    setPrediction(null);

    try {
      // Load model from public folder
      const model = await tf.loadLayersModel("/tfjs_files/model.json");

      const imageTensor = tf.browser.fromPixels(img)
        .expandDims(0)
        .expandDims(-1)
        .div(255.0)
        .reshape([-1, 256, 256, 3]);

      const pred = model.predict(imageTensor) as tf.Tensor;
      const results = await pred.data();
      const confidence = Math.max(...results);
      const index = results.findIndex((r) => r === confidence);
      const type = labels[index];

      console.log(`Pixsoil Prediction: ${type} (${(confidence * 100).toFixed(2)}%)`);

      if (type === "not" || type === "alike" || confidence < 0.75) {
        setNotRecognized(true);
      } else {
        setPrediction({ confidence, type });
      }
    } catch (err) {
      console.error("Error running tfjs model:", err);
    } finally {
      setClassifying(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#021c16] transition-colors duration-300 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-emerald-100/50 to-transparent dark:from-emerald-900/20 pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-300/20 dark:bg-emerald-800/20 rounded-full blur-3xl pointer-events-none" />

      <Navigation />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 mt-8"
        >
          <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300 text-sm font-bold tracking-wider uppercase mb-4 inline-block">
            Smart Farming
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">
            Soil to Crop <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500 dark:from-emerald-400 dark:to-teal-300">Intelligence</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Discover the optimal crops for your land using traditional soil metrics or cutting-edge AI image classification.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* LEFT COLUMN: Image Upload Feature */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <Card className="glass-card shadow-lg hover:shadow-xl transition-all duration-300 bg-white/70 dark:bg-[#022c22]/70 h-full">
              <CardHeader className="border-b border-emerald-100/50 dark:border-emerald-800/30 bg-emerald-50/50 dark:bg-emerald-900/10 rounded-t-xl">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Powered by Pixsoil AI</span>
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                </div>
                <CardTitle className="text-2xl text-slate-800 dark:text-white font-bold flex items-center gap-2">
                  <ImageIcon className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                  Analyze Soil Image
                </CardTitle>
                <CardDescription className="text-slate-600 dark:text-slate-300 text-sm opacity-90">
                  Upload a clear image of your soil. Our ML model will identify its type to guide your farming decisions.
                </CardDescription>
              </CardHeader>

              <CardContent className="p-6">
                <div
                  className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 cursor-pointer ${imageSrc ? 'border-emerald-500 bg-emerald-50/50 dark:border-emerald-400 dark:bg-emerald-900/20' : 'border-slate-300 hover:border-emerald-400 hover:bg-emerald-50/30 dark:border-emerald-800 dark:hover:border-emerald-600 dark:hover:bg-emerald-900/10'
                    }`}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    accept="image/*"
                    onChange={handleImageUpload}
                  />

                  {imageSrc ? (
                    <div className="space-y-4">
                      <div className="w-full h-48 sm:h-64 relative rounded-lg overflow-hidden border border-emerald-200 dark:border-emerald-800">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={imageSrc}
                          alt="Soil upload"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400 underline decoration-emerald-300 underline-offset-4">Change Image</p>
                    </div>
                  ) : (
                    <div className="py-8 flex flex-col items-center gap-3">
                      <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-2 shadow-sm">
                        <Upload className="w-8 h-8" />
                      </div>
                      <h3 className="font-semibold text-slate-800 dark:text-white">Click to upload image</h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 max-w-[200px]">PNG, JPG up to 10MB</p>
                    </div>
                  )}
                </div>

                {/* Classification Results */}
                {classifying && (
                  <div className="mt-6 flex flex-col items-center justify-center py-6 bg-slate-50/50 dark:bg-[#011c16]/50 rounded-xl border border-slate-100 dark:border-emerald-900/30">
                    <Loader2 className="w-8 h-8 text-emerald-600 animate-spin mb-3" />
                    <p className="text-emerald-800 dark:text-emerald-300 font-medium animate-pulse">Running TensorFlow AI Model...</p>
                  </div>
                )}

                {!classifying && notRecognized && (
                  <div className="mt-6 p-5 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/50 rounded-xl">
                    <h4 className="text-amber-800 dark:text-amber-400 font-bold mb-1 flex items-center gap-2">
                      Hmmm 🤔
                    </h4>
                    <p className="text-sm text-amber-900/80 dark:text-amber-200/80">
                      The image could not be recognized as soil with high confidence. Please ensure the image is clear and remove unnecessary objects.
                    </p>
                  </div>
                )}

                {!classifying && prediction && (
                  <div className="mt-6 space-y-4">
                    <div className="p-5 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800/50 rounded-xl shadow-inner animate-in fade-in slide-in-from-bottom-4">
                      <h4 className="text-xs uppercase font-bold tracking-wider text-emerald-600 dark:text-emerald-400 mb-2">Analysis Result</h4>
                      <div className="flex items-end gap-3 mb-2">
                        <span className="text-3xl font-black text-slate-900 dark:text-white capitalize">{prediction.type} Soil</span>
                      </div>

                      <div className="space-y-2 mt-4">
                        <div className="flex justify-between text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                          <span>AI Confidence</span>
                          <span>{(prediction.confidence * 100).toFixed(1)}%</span>
                        </div>
                        <div className="w-full h-2 bg-emerald-200 dark:bg-emerald-950 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-1000 ease-out"
                            style={{ width: `${prediction.confidence * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    {((type) => {
                      const soilData = soil_properties.find(s => s.name === type);
                      if (!soilData) return null;

                      const mappedPlantKey = soilData["Suitable Plants"] as keyof typeof plants;
                      const plantKeyStr = Object.keys(plants).find(k => k.toLowerCase() === mappedPlantKey?.toLowerCase()) as keyof typeof plants | undefined;
                      const recommendedPlants = plantKeyStr ? plants[plantKeyStr] : undefined;

                      return (
                        <div className="animate-in fade-in slide-in-from-bottom-6 duration-700">
                          <div className="bg-white/50 dark:bg-[#011c16]/50 border border-emerald-100 dark:border-emerald-900/40 rounded-xl p-5 mb-4 shadow-sm">
                            <h5 className="font-bold text-slate-800 dark:text-slate-200 mb-2 border-b border-emerald-100 dark:border-emerald-800/50 pb-2">Soil Characteristics</h5>
                            <ul className="text-sm space-y-3 text-slate-600 dark:text-slate-400 mt-3">
                              <li><strong className="text-emerald-700 dark:text-emerald-400 block mb-0.5">Overview</strong> {soilData.Overview}</li>
                              <li><strong className="text-emerald-700 dark:text-emerald-400 block mb-0.5">Texture</strong> {soilData.Texture}</li>
                              <li><strong className="text-emerald-700 dark:text-emerald-400 block mb-0.5">Water Capacity & Porosity</strong> {soilData["Water and Nutrient Holding Capacity"]} capacity / {soilData.Porosity} porosity</li>
                              <li><strong className="text-emerald-700 dark:text-emerald-400 block mb-0.5">How to Improve</strong> {soilData["How to improve the soil"]}</li>
                            </ul>
                          </div>

                          {recommendedPlants && recommendedPlants.length > 0 && (
                            <div className="bg-emerald-500/5 border border-emerald-200/50 dark:border-emerald-800/50 rounded-xl p-5 shadow-sm">
                              <h5 className="font-bold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
                                <span className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300 p-1 rounded-md text-xs">🌱</span>
                                Suitable Crops for {prediction.type}
                              </h5>
                              <div className="grid grid-cols-1 gap-3 max-h-80 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-emerald-200 dark:scrollbar-thumb-emerald-800">
                                {recommendedPlants.map((plant, idx) => (
                                  <div key={idx} className="flex gap-3 items-start bg-white dark:bg-[#022c22] p-3 rounded-lg border border-emerald-100 dark:border-emerald-900/40">
                                    <div className="w-16 h-16 shrink-0 rounded-md overflow-hidden bg-emerald-50 dark:bg-emerald-900/40 border border-emerald-100 dark:border-emerald-800/40 flex items-center justify-center">
                                      {/* eslint-disable-next-line @next/next/no-img-element */}
                                      <img src={plant.image} alt={plant.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                      <h6 className="font-bold text-emerald-800 dark:text-emerald-300 text-sm">{plant.name}</h6>
                                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2" title={plant.description}>{plant.description}</p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )
                    })(prediction.type)}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>


          {/* RIGHT COLUMN: Manual Data Entry */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-7"
          >
            <Card className="glass-card shadow-lg hover:shadow-xl transition-all duration-300 bg-white/70 dark:bg-[#022c22]/70 h-full relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 dark:bg-emerald-400/5 rounded-bl-full pointer-events-none" />

              <CardHeader className="pb-4">
                <CardTitle className="text-xl sm:text-2xl text-slate-800 dark:text-white font-bold">
                  Detailed Soil Metrics
                </CardTitle>
                <CardDescription className="text-slate-600 dark:text-slate-300">
                  For precise algorithmic recommendations, enter your exact soil laboratory data below.
                </CardDescription>
              </CardHeader>

              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="N" className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                        Nitrogen <span className="text-xs font-normal text-slate-500">(N)</span>
                      </Label>
                      <Input id="N" type="number" name="N" value={formData.N} onChange={handleChange} placeholder="e.g. 90" className="border-slate-200 dark:border-emerald-800/40 focus-visible:ring-emerald-500 dark:bg-[#011c16]/50 bg-white/50" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="P" className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                        Phosphorus <span className="text-xs font-normal text-slate-500">(P)</span>
                      </Label>
                      <Input id="P" type="number" name="P" value={formData.P} onChange={handleChange} placeholder="e.g. 42" className="border-slate-200 dark:border-emerald-800/40 focus-visible:ring-emerald-500 dark:bg-[#011c16]/50 bg-white/50" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="K" className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                        Potassium <span className="text-xs font-normal text-slate-500">(K)</span>
                      </Label>
                      <Input id="K" type="number" name="K" value={formData.K} onChange={handleChange} placeholder="e.g. 43" className="border-slate-200 dark:border-emerald-800/40 focus-visible:ring-emerald-500 dark:bg-[#011c16]/50 bg-white/50" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="temperature" className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                        Temperature (°C)
                      </Label>
                      <Input id="temperature" type="number" step="0.1" name="temperature" value={formData.temperature} onChange={handleChange} placeholder="e.g. 20.8" className="border-slate-200 dark:border-emerald-800/40 focus-visible:ring-emerald-500 dark:bg-[#011c16]/50 bg-white/50" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="humidity" className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                        Humidity (%)
                      </Label>
                      <Input id="humidity" type="number" step="0.1" name="humidity" value={formData.humidity} onChange={handleChange} placeholder="e.g. 82.0" className="border-slate-200 dark:border-emerald-800/40 focus-visible:ring-emerald-500 dark:bg-[#011c16]/50 bg-white/50" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="ph" className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                        pH Level
                      </Label>
                      <Input id="ph" type="number" step="0.1" name="ph" value={formData.ph} onChange={handleChange} placeholder="e.g. 6.5" className="border-slate-200 dark:border-emerald-800/40 focus-visible:ring-emerald-500 dark:bg-[#011c16]/50 bg-white/50" required />
                    </div>
                    <div className="space-y-2 md:col-span-2 lg:col-span-3">
                      <Label htmlFor="rainfall" className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                        Average Rainfall (mm)
                      </Label>
                      <Input id="rainfall" type="number" step="0.1" name="rainfall" value={formData.rainfall} onChange={handleChange} placeholder="e.g. 202.9" className="border-slate-200 dark:border-emerald-800/40 focus-visible:ring-emerald-500 dark:bg-[#011c16]/50 bg-white/50" required />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white py-6 text-lg font-bold rounded-xl shadow-[0_0_20px_rgba(5,150,105,0.3)] hover:shadow-[0_0_25px_rgba(5,150,105,0.5)] transition-all duration-300 border-none"
                  >
                    {loading ? (
                      <div className="flex items-center justify-center gap-3">
                        <Loader2 className="w-6 h-6 animate-spin" />
                        <span>Analyzing Data...</span>
                      </div>
                    ) : (
                      "Synthesize Growth Strategy"
                    )}
                  </Button>
                </form>

                {error && (
                  <div className="mt-8 p-4 bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 rounded-r-xl">
                    <p className="text-red-700 dark:text-red-400 font-medium">Error: {error}</p>
                  </div>
                )}

                {recommendation && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="mt-8"
                  >
                    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/40 dark:to-teal-900/20 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-6 text-center shadow-inner relative overflow-hidden">
                      {/* Decorative elements */}
                      <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-400/20 rounded-full blur-2xl pointer-events-none" />
                      <div className="absolute bottom-0 left-0 w-32 h-32 bg-teal-400/20 rounded-full blur-2xl pointer-events-none" />

                      <p className="text-sm font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-2">Optimal Crop Match</p>

                      <div className="flex justify-center items-center gap-4 my-4">
                        <span className="text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-700 to-teal-600 dark:from-emerald-400 dark:to-teal-300 capitalize drop-shadow-sm">
                          {recommendation}
                        </span>
                      </div>

                      <p className="text-emerald-800 dark:text-emerald-200/80 text-sm max-w-sm mx-auto">
                        Based on the detailed metrics provided, this crop has the highest probability of successful yield in your environment.
                      </p>
                    </div>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>
    </div>
  );
}