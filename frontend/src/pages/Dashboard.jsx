import logo from "../assets/logo/logo.png";
import { auth } from "../firebase";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";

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

  try {
     setLoading(true);
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/analyze`,
      {
        method: "POST",
        body: formData,
      }
    );

    const result = await response.json();

    const newFile = {
      name: result.filename,
      type: file.name.split(".").pop().toUpperCase(),
      trustScore: result.trust_score,
      contradictions: result.contradictions,
      status: result.status,
      date: "Today",
      contradictionDetails: result.contradiction_details,
      evidenceFound: result.evidence_found,
      claimsFound: result.claims_found,
      factResults: result.fact_results,
      falseClaims: result.false_claims,
      chartAnalysis: result.chart_analysis,
      biasFound: result.bias_found,
      trustReasons: result.trust_reasons,
    };

    const docRef = await addDoc(collection(db, "analyses"), {
      userId: user.uid,
      ...newFile,
    });

    newFile.id = docRef.id;

    setUploadedFiles((prev) => [...prev, newFile]);
    setLoading(false);

  } catch (error) {
    console.log(error);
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
      (acc, file) => acc + file.contradictions,
      0
    ),
    trustScore:
      uploadedFiles.length > 0
        ? Math.round(
            uploadedFiles.reduce(
              (acc, file) => acc + file.trustScore,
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
        <div className="grid grid-cols-4 gap-6 mb-10">
          {[
            {
              icon: <FileText size={22} />,
              value: stats.documents,
              label: "Documents Analyzed",
            },
            {
              icon: <ShieldCheck size={22} />,
              value: stats.reports,
              label: "Trust Reports",
            },
            {
              icon: <AlertTriangle size={22} />,
              value: stats.contradictions,
              label: "Contradictions Found",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-6 shadow-lg border border-[#EFE8DD]"
            >
              <div className="w-12 h-12 rounded-xl bg-[#F8F2E9] flex items-center justify-center text-[#BC8A49] mb-4">
                {item.icon}
              </div>

              <h3 className="text-[34px] font-bold text-[#0E5A4A]">
                {item.value}
              </h3>

              <p className="text-[#5B6472] mt-2">{item.label}</p>
            </div>
          ))}

          {/* Trust Score */}
          <div className="bg-white rounded-3xl p-6 shadow-lg border border-[#EFE8DD] flex items-center justify-between">
            <div>
              <h3 className="text-[34px] font-bold text-[#0E5A4A]">
                {stats.trustScore}%
              </h3>

              <p className="text-[#5B6472] mt-2">
                Average Trust Score
              </p>
            </div>

            <div className="relative w-20 h-20 flex items-center justify-center">
  <svg className="absolute top-0 left-0 w-20 h-20 -rotate-90">
    <circle
      cx="40"
      cy="40"
      r="34"
      stroke="#E9E2D5"
      strokeWidth="6"
      fill="none"
    />

    <circle
      cx="40"
      cy="40"
      r="34"
      stroke="#BC8A49"
      strokeWidth="6"
      fill="none"
      strokeDasharray={2 * Math.PI * 34}
      strokeDashoffset={
        2 * Math.PI * 34 -
        (stats.trustScore / 100) * (2 * Math.PI * 34)
      }
      strokeLinecap="round"
    />
  </svg>

  <span className="text-[#0E5A4A] font-bold text-lg z-10">
    {stats.trustScore}%
  </span>
</div>
          </div>
        </div>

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

    {/* Summary cards */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

      <div className="bg-[#F8F4EC] rounded-2xl p-6">
        <p className="text-gray-500 text-sm">Trust Score</p>
        <h4 className="text-3xl font-bold text-[#0E5A4A]">
          {selectedAnalysis.trustScore}%
        </h4>
      </div>

      <div className="bg-[#F8F4EC] rounded-2xl p-6">
        <p className="text-gray-500 text-sm">False Claims</p>
        <h4 className="text-3xl font-bold text-[#BC8A49]">
          {selectedAnalysis.falseClaims}
        </h4>
      </div>

      <div className="bg-[#F8F4EC] rounded-2xl p-6">
        <p className="text-gray-500 text-sm">Contradictions</p>
        <h4 className="text-3xl font-bold text-red-500">
          {selectedAnalysis.contradictions}
        </h4>
      </div>

    </div>
    {/* Why this score */}
<div className="mb-8">
  <h4 className="text-xl font-semibold text-[#BC8A49] mb-3">
    Why this score?
  </h4>

  {selectedAnalysis.trustReasons?.length > 0 ? (
    <ul className="space-y-2">
      {selectedAnalysis.trustReasons.map((reason, index) => (
        <li
          key={index}
          className="bg-[#F8F4EC] p-3 rounded-xl"
        >
          {reason}
        </li>
      ))}
    </ul>
  ) : (
    <p className="text-gray-500">
      No major issues detected
    </p>
  )}
</div>

    {/* Evidence */}
    <div className="mb-8">
      <h4 className="text-xl font-semibold text-[#BC8A49] mb-3">
        Evidence Found
      </h4>

      {selectedAnalysis.evidenceFound?.length > 0 ? (
        <ul className="space-y-2">
          {selectedAnalysis.evidenceFound.map((item, index) => (
            <li key={index} className="bg-[#F8F4EC] p-3 rounded-xl">
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No evidence found</p>
      )}
    </div>

    {/* Claims */}
    <div className="mb-8">
      <h4 className="text-xl font-semibold text-[#BC8A49] mb-3">
        Claims Found
      </h4>

      {selectedAnalysis.claimsFound?.length > 0 ? (
        <ul className="space-y-2">
          {selectedAnalysis.claimsFound.map((claim, index) => (
            <li key={index} className="bg-[#F8F4EC] p-3 rounded-xl">
              {claim}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No claims found</p>
      )}
    </div>
    <div className="mb-8">
  <h4 className="text-xl font-semibold text-[#BC8A49] mb-3">
    Fact Verification
  </h4>

  {selectedAnalysis.factResults?.map((fact, index) => (
    <div key={index} className="bg-[#F8F4EC] p-4 rounded-xl mb-2">
      <p>{fact.claim}</p>
      <p
        className={`font-medium ${
          fact.verified ? "text-green-600" : "text-red-600"
        }`}
      >
        {fact.verified ? "Verified" : "False / Unverified"}
      </p>
    </div>
  ))}
</div>


<div className="mb-8">
  <h4 className="text-xl font-semibold text-[#BC8A49] mb-3">
    Chart Analysis
  </h4>

  {selectedAnalysis.chartAnalysis ? (
    <div className="bg-[#F8F4EC] p-4 rounded-xl space-y-4">
      
      <p>
        <strong>Chart Detected:</strong>{" "}
        {selectedAnalysis.chartAnalysis.chart_detected ? "Yes" : "No"}
      </p>

      <p>
        <strong>Dimensions:</strong>{" "}
        {selectedAnalysis.chartAnalysis.dimensions}
      </p>

      {selectedAnalysis.chartAnalysis.analysis_summary?.length > 0 ? (
        <div>
          <strong>Analysis:</strong>
          <ul className="list-disc ml-6 mt-2 space-y-2">
            {selectedAnalysis.chartAnalysis.analysis_summary.map(
              (item, index) => (
                <li key={index} className="text-[#BC8A49]">
                  {item}
                </li>
              )
            )}
          </ul>
        </div>
      ) : (
        <p className="text-green-600 font-medium">
          No suspicious chart manipulation found
        </p>
      )}
    </div>
  ) : (
    <p className="text-gray-500">No chart analysis found</p>
  )}
</div>
 
 <div className="mb-8">
  <h4 className="text-xl font-semibold text-[#BC8A49] mb-3">
    Bias Detection
  </h4>

  {selectedAnalysis.biasFound?.length > 0 ? (
    <ul className="space-y-2">
      {selectedAnalysis.biasFound.map((bias, index) => (
        <li
          key={index}
          className="bg-yellow-50 border border-yellow-200 p-3 rounded-xl"
        >
          {bias.type === "keyword_bias" ? (
            <p>
              Biased word detected: <strong>{bias.word}</strong>
            </p>
          ) : (
            <p>
              Semantic bias detected ({bias.label}) — confidence:{" "}
              {bias.score}
            </p>
          )}
        </li>
      ))}
    </ul>
  ) : (
    <p className="text-gray-500">No bias detected</p>
  )}
</div>
    {/* Contradictions */}
    <div>
      <h4 className="text-xl font-semibold text-[#BC8A49] mb-3">
        Contradictions
      </h4>

      {selectedAnalysis.contradictionDetails?.length > 0 ? (
        <ul className="space-y-3">
          {selectedAnalysis.contradictionDetails.map((item, index) => (
            <li
              key={index}
              className="bg-red-50 border border-red-100 p-4 rounded-xl"
            >
              <p>{item.sentence1}</p>
              <p className="text-red-500 font-medium my-2">↕</p>
              <p>{item.sentence2}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No contradictions found</p>
      )}
    </div>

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
          <td className="px-8 py-5">{file.trustScore}%</td>

          {/* Status */}
          <td className="px-8 py-5">
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                file.status === "Verified"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {file.status}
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