import logo from "../assets/logo/logo.png";
import { auth } from "../firebase";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import StatsCards from "../components/dashboard/StatsCards";
import TrustOverview from "../components/dashboard/TrustOverview";
import ExecutiveSummary from "../components/dashboard/ExecutiveSummary";
import ClaimsTable from "../components/dashboard/ClaimsTable";
import SourceCredibility from "../components/dashboard/SourceCredibility";
import BiasDetection from "../components/dashboard/BiasDetection";
import Recommendations from "../components/dashboard/Recommendations";
import ChartAnalysis from "../components/dashboard/ChartAnalysis";
import {
  UploadCloud,
  Search,
  LogOut,
  FileText,
  ShieldCheck,
  AlertTriangle,
} from "lucide-react";

import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  deleteDoc,
  doc,
} from "firebase/firestore";

import { db } from "../firebase";

import { useEffect, useState, useRef } from "react";

export default function Dashboard() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAnalysis, setSelectedAnalysis] = useState(null);
  // Fetch logged-in user
useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
    setUser(currentUser);

    if (currentUser) {
      await fetchUserFiles(currentUser.uid);
    }
  });

  return () => unsubscribe();
}, []);

  // Logout
  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  // Open file selector
  const handleUploadClick = () => {
    fileInputRef.current.click();
  };
  

 const handleFileChange = async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const formData = new FormData();
  formData.append("file", file);

  setLoading(true);

  try {
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/analyze`,
      {
        method: "POST",
        body: formData,
      }
    );

    const result = await response.json();

   const newFile = {
  name: result.document?.name || file.name,

  type: file.name.split(".").pop().toUpperCase(),

  date: new Date().toLocaleDateString(),

  status: result.overview?.risk_level || "Unknown",

  overview: result.overview,

  executive_summary: result.executive_summary,

  evidence_summary: result.evidence_summary,

  claims: result.claims,

  bias: result.bias,

  sources: result.sources,

  strengths: result.strengths,

  weaknesses: result.weaknesses,

  reasoning: result.reasoning,

  recommendations: result.recommendations,

  document: result.document,
  chartAnalysis: result.chart_analysis ?? null,
};
  
   const docRef = await addDoc(
      collection(db, "analyses"),
      {
        userId: user.uid,
        ...newFile,
      }
    );

    newFile.id = docRef.id;

    setUploadedFiles((prev) => [...prev, newFile]);

    // VERY IMPORTANT
    setSelectedAnalysis(newFile);
    

  } catch (error) {
    console.log("Upload error:", error);
  } finally {
    // ALWAYS runs
    setLoading(false);
  }
};

const fetchUserFiles = async (uid) => {
  const q = query(
    collection(db, "analyses"),
    where("userId", "==", uid)
  );

  const querySnapshot = await getDocs(q);

  const files = querySnapshot.docs.map((doc) => ({
  id: doc.id,
  ...doc.data(),
}));

  setUploadedFiles(files);
};
const handleDelete = async (id) => {
  try {
    await deleteDoc(doc(db, "analyses", id));

    setUploadedFiles((prev) =>
      prev.filter((file) => file.id !== id)
    );

  } catch (error) {
    console.log(error);
    setLoading(false);
  }
};

  // Dynamic stats
  const stats = {
  documents: uploadedFiles.length,

  reports: uploadedFiles.length,

  contradictions: uploadedFiles.reduce(
    (acc, file) =>
      acc + (file.evidence_summary?.contradicted_claims || 0),
    0
  ),

  trustScore:
    uploadedFiles.length > 0
      ? Math.round(
          uploadedFiles.reduce(
            (acc, file) =>
              acc + (file.overview?.trust_score || 0),
            0
          ) / uploadedFiles.length
        )
      : 0,
};
const filteredFiles = uploadedFiles.filter((file) =>
  file.name.toLowerCase().includes(searchTerm.toLowerCase())
);
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FAF7F1] via-[#F8F4EC] to-[#F3EEE5]">

      {/* Navbar */}
      <header className="w-full bg-white/90 backdrop-blur-md border-b border-[#E8E0D2] shadow-sm">
        <div className="max-w-[1500px] mx-auto px-8 py-5 flex items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-4 flex-shrink-0">
            <img src={logo} alt="logo" className="w-14 h-14" />

            <div>
              <h1 className="text-[30px] font-bold leading-none">
                <span className="text-[#0E5A4A]">Verity</span>
                <span className="text-[#BC8A49]">Veda</span>
              </h1>

              <p className="text-[9px] tracking-[5px] text-gray-400 mt-1">
                KNOWLEDGE THROUGH VERIFICATION
              </p>
            </div>
          </div>

          {/* Search */}
          <div className="flex-1 flex justify-center px-16">
            <div className="relative w-[420px]">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
  type="text"
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  placeholder="          Search analyses..."
  className="w-full h-12 pl-12 pr-4 rounded-2xl border border-[#E4DCCD] bg-white shadow-sm outline-none"
/>
            </div>
          </div>

          {/* Profile */}
          <div className="flex items-center gap-5 flex-shrink-0">
            <div className="w-12 h-12 rounded-full bg-[#0E5A4A] text-white flex items-center justify-center font-bold shadow-md">
              {user?.displayName?.charAt(0).toUpperCase() || "U"}
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-[#0E5A4A] font-medium"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main */}
      <div className="max-w-[1600px] mx-auto px-8 py-12">

        {/* Welcome */}
        <div className="mb-10">
          <h2 className="text-[42px] font-bold text-[#0E5A4A]">
            Welcome Back, {user?.displayName || "User"}
          </h2>

          <p className="text-[#5B6472] text-[18px] mt-2">
            Continue analyzing documents for trust and authenticity.
          </p>
        </div>

        {/* Stats */}
         <StatsCards stats={stats} />

        {/* Upload Section */}
        <div className="relative mb-12">
          <div className="absolute inset-0 rounded-[32px] bg-gradient-to-r from-[#BC8A49]/10 via-transparent to-[#0E5A4A]/10 blur-xl"></div>

          <div className="relative bg-white rounded-[32px] border-[2px] border-dashed border-[#BC8A49] shadow-xl px-10 py-14 min-h-[240px] text-center">

            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              onChange={handleFileChange}
            />

            <div className="flex justify-center mb-6">
              <button
                onClick={handleUploadClick}
                className="w-20 h-20 rounded-full bg-[#F8F2E9] flex items-center justify-center shadow-md hover:scale-105 transition"
              >
                <UploadCloud
                  size={38}
                  className="text-[#BC8A49]"
                />
              </button>
            </div>

            <h3 className="text-[32px] font-bold text-[#0E5A4A]">
              Upload Files for Verification
            </h3>

            <p className="text-[#5B6472] text-[17px] mt-4 max-w-[1700px] mx-auto leading-8 text-center">
              Upload PDF, PPTX, DOCX or image files to detect manipulated
              charts, unsupported claims and hidden contradictions.
            </p>

           <button
  onClick={handleUploadClick}
  className="mt-8 px-8 py-3 rounded-xl bg-[#0E5A4A] text-white font-medium shadow-lg hover:bg-[#0B4A3D] transition"
>
  {loading ? "Analyzing..." : "Choose File"}
</button>
          </div>
        </div>
        {selectedAnalysis && (
  <div className="mt-8 bg-white rounded-3xl shadow-lg border border-[#EFE8DD] p-8">

    {/* Title */}
    <div className="flex justify-between items-center mb-8">
      <h3 className="text-3xl font-bold text-[#0E5A4A]">
        Analysis Details
      </h3>

      <span
        className={`px-4 py-2 rounded-full text-sm font-medium ${
          selectedAnalysis.status === "Verified"
            ? "bg-green-100 text-green-700"
            : "bg-red-100 text-red-700"
        }`}
      >
        {selectedAnalysis.status}
      </span>
    </div>

   <TrustOverview
  overview={selectedAnalysis?.overview}
  metrics={selectedAnalysis?.evidence_summary}
/>
  <ExecutiveSummary
    summary={selectedAnalysis?.executive_summary}
/>

    {/* Claims */}
    <ClaimsTable
  claims={selectedAnalysis?.claims}
/>
<SourceCredibility
    sources={selectedAnalysis?.sources}
/>
<ChartAnalysis
  chart={selectedAnalysis?.chartAnalysis}
/>
 
     <BiasDetection
    bias={selectedAnalysis?.bias}
/>
<Recommendations
    recommendations={selectedAnalysis?.recommendations}
/>
 </div>   
)}         

        {/* Recent Analyses */}
        <div>
          <h3 className="text-[34px] font-bold text-[#0E5A4A] mb-6">
            Recent Analyses
          </h3>

          <div className="bg-white rounded-3xl shadow-lg border border-[#EFE8DD] overflow-hidden">
  <table className="w-full">
  <thead className="bg-[#F8F4EC]">
    <tr>
      <th className="px-8 py-5 text-left">File</th>
      <th className="px-8 py-5 text-left">Type</th>
      <th className="px-8 py-5 text-left">Trust Score</th>
      <th className="px-8 py-5 text-left">Status</th>
      <th className="px-8 py-5 text-left">Date</th>
      <th className="px-8 py-5 text-left">Action</th>
      <th className="px-8 py-5 text-left">Analysis</th>
    </tr>
  </thead>

  <tbody>
    {filteredFiles.length > 0 ? (
      filteredFiles.map((file) => (
        <tr key={file.id} className="border-t border-[#EFE8DD]">
          
          {/* File Name */}
          <td className="px-8 py-5">{file.name}</td>

          {/* Type */}
          <td className="px-8 py-5">{file.type}</td>

          {/* Trust Score */}
          <td className="px-8 py-5">{file.overview?.trust_score}%</td>

          {/* Status */}
          <td className="px-8 py-5">
  <span
    className={`px-3 py-1 rounded-full text-sm font-medium ${
      file.overview?.risk_level === "Low"
        ? "bg-green-100 text-green-700"
        : file.overview?.risk_level === "Medium"
        ? "bg-yellow-100 text-yellow-700"
        : "bg-red-100 text-red-700"
    }`}
  >
    {file.overview?.risk_level}
  </span>
</td>

          {/* Date */}
          <td className="px-8 py-5">{file.date}</td>

          {/* Delete */}
          <td className="px-8 py-5">
            <button
              onClick={() => handleDelete(file.id)}
              className="text-red-600 font-medium hover:underline"
            >
              Delete
            </button>
          </td>

          {/* View Analysis */}
          <td className="px-8 py-5">
            <button
              onClick={() => setSelectedAnalysis(file)}
              className="text-[#BC8A49] font-medium hover:underline"
            >
              View
            </button>
          </td>

        </tr>
      ))
    ) : (
      <tr className="border-t border-[#EFE8DD]">
        <td className="px-8 py-5">No files uploaded yet</td>
        <td className="px-8 py-5">-</td>
        <td className="px-8 py-5">-</td>
        <td className="px-8 py-5">-</td>
        <td className="px-8 py-5">-</td>
        <td className="px-8 py-5">-</td>
        <td className="px-8 py-5">-</td>
      </tr>
    )}
  </tbody>
</table>

            
          </div>
        </div>

      </div>
    </div>
  );
}