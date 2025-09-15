import React, { useState } from "react";
import { RegistrationData, AMCCompany } from "@/types";

interface Props {
  data: RegistrationData;
  updateData: (updates: Partial<RegistrationData>) => void;
  selectedCompanies: AMCCompany[];
}

export default function ReviewStep({
  data,
  updateData,
  selectedCompanies
}: Props) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCompanyToggle = (companyId: string) => {
    const currentSelected = data.selectedCompanyIds || [];
    const updatedSelected = currentSelected.includes(companyId) ?
    currentSelected.filter((id) => id !== companyId) :
    [...currentSelected, companyId];
    updateData({ selectedCompanyIds: updatedSelected });
  };

  const handleComplete = async () => {
    if (data.termsAccepted && data.privacyAccepted && !isSubmitting) {
      setIsSubmitting(true);
      try {
        const response = await fetch("/api/save-registration", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data)
        });

        const result = await response.json();
        if (result.success) {
          window.location.href = "/register/success";
        } else {
          alert(`Registration failed: ${result.error}`);
        }
      } catch (error) {
        alert("Failed to submit registration. Please try again.");
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <div className="space-y-8" data-oid="jxnak3k">
      {/* Selected AMC Companies with Checkboxes */}
      <div className="bg-slate-50 rounded-lg p-6" data-oid="ha90vf0">
        <h3
          className="text-lg font-medium text-slate-900 mb-4"
          data-oid="qd.w1c8">

          Selected AMC Companies
        </h3>
        <div
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          data-oid="9e5b-hl">

          {selectedCompanies.map((company) =>
          <div
            key={company.id}
            className="bg-white rounded-lg border border-slate-200 p-4"
            data-oid="ywu54fy">

              <div className="flex items-start gap-3" data-oid="9ip:enr">
                <input
                type="checkbox"
                checked={
                data.selectedCompanyIds?.includes(company.id) || false
                }
                onChange={() => handleCompanyToggle(company.id)}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
                data-oid="wj5cf:o" />


                <div className="flex-1" data-oid="ibje71q">
                  <h4
                  className="font-medium text-slate-900 mb-2"
                  data-oid="sd.6ipv">

                    {company.name}
                  </h4>
                  <p className="text-sm text-slate-600 mb-3" data-oid="xfk_4:e">
                    State: {company.state}
                  </p>
                  <a
                  href={company.signupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm font-medium text-emerald-600 hover:text-emerald-700"
                  data-oid="va8n6gg">

                    Complete Signup →
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Terms and Privacy */}
      <div className="bg-slate-50 rounded-lg p-6" data-oid="m6l3dq1">
        <h3
          className="text-lg font-medium text-slate-900 mb-4"
          data-oid="1ummgst">

          Terms & Conditions
        </h3>
        <div className="space-y-4" data-oid="fd0gwgp">
          <label className="flex items-start space-x-3" data-oid="yl2627l">
            <input
              type="checkbox"
              checked={data.termsAccepted || false}
              onChange={(e) => updateData({ termsAccepted: e.target.checked })}
              className="mt-1 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
              required
              data-oid="qni7gx2" />


            <span className="text-sm text-slate-700" data-oid="3ird302">
              I agree to the{" "}
              <a
                href="/terms"
                className="text-emerald-600 hover:text-emerald-700 font-medium"
                data-oid="lhc0:al">

                Terms of Service
              </a>{" "}
              and acknowledge that I have read and understand the terms
              governing the use of this platform.
            </span>
          </label>

          <label className="flex items-start space-x-3" data-oid="2.cc.wq">
            <input
              type="checkbox"
              checked={data.privacyAccepted || false}
              onChange={(e) =>
              updateData({ privacyAccepted: e.target.checked })
              }
              className="mt-1 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
              required
              data-oid="c5vsqqx" />


            <span className="text-sm text-slate-700" data-oid="b.rhkkm">
              I agree to the{" "}
              <a
                href="/privacy"
                className="text-emerald-600 hover:text-emerald-700 font-medium"
                data-oid="b.us091">

                Privacy Policy
              </a>{" "}
              and consent to the collection and use of my information as
              described.
            </span>
          </label>
        </div>
      </div>

      {/* Complete Registration Button */}
      <div className="text-center" data-oid="0ivi-0y">
        <button
          onClick={handleComplete}
          disabled={
          !data.termsAccepted || !data.privacyAccepted || isSubmitting
          }
          className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed"
          data-oid="0doz00d">

          {isSubmitting ?
          <>
              <svg
              className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              data-oid="-efnt:v">

                <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
                data-oid="4tzgvl_">
              </circle>
                <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                data-oid="nwam.5t">
              </path>
              </svg>
              Saving Registration...
            </> :

          "Complete Registration"
          }
        </button>
        <p className="mt-3 text-sm text-slate-600" data-oid="8xvrbzi">
          By completing registration, you confirm all information provided is
          accurate and complete.
        </p>
      </div>
    </div>);

}