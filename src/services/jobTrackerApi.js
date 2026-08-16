const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080';

const STATUS_TO_API = {
  applied: 'APPLIED',
  screening: 'SCREENING',
  interview: 'INTERVIEW',
  offer: 'OFFER',
  rejected: 'REJECTED',
};

const STATUS_FROM_API = Object.fromEntries(
  Object.entries(STATUS_TO_API).map(([uiStatus, apiStatus]) => [apiStatus, uiStatus])
);

const unwrap = async (response) => {
  const body = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(body?.message || body?.error || `Request failed with ${response.status}`);
  }

  return body?.data ?? body;
};

const request = (path, options = {}) => {
  const headers = options.body
    ? { 'Content-Type': 'application/json', ...options.headers }
    : options.headers;

  return fetch(`${API_BASE_URL}${path}`, { ...options, headers }).then(unwrap);
};

const normalizeDate = (value) => {
  if (!value) {
    return new Date().toISOString().slice(0, 10);
  }

  return String(value).slice(0, 10);
};

const formatSalary = ({ salaryMin, salaryMax, currency }) => {
  if (salaryMin == null && salaryMax == null) {
    return '';
  }

  const prefix = currency ? `${currency} ` : '';
  if (salaryMin != null && salaryMax != null) {
    return `${prefix}${salaryMin} - ${salaryMax}`;
  }

  return `${prefix}${salaryMin ?? salaryMax}`;
};

const parseOptionalNumber = (value) => {
  if (value === '' || value == null) {
    return null;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

const mapJobFromApi = (job) => ({
  id: String(job.id),
  company: job.company || '',
  jobRole: job.role || '',
  location: job.location || '',
  appliedDate: job.appliedDate || '',
  status: STATUS_FROM_API[job.status] || String(job.status || 'APPLIED').toLowerCase(),
  applicationSource: job.source || '',
  salaryMin: job.salaryMin ?? '',
  salaryMax: job.salaryMax ?? '',
  currency: job.currency || 'INR',
  salary: formatSalary(job),
  notes: job.notes || '',
  createdAt: job.createdAt,
  updatedAt: job.updatedAt,
});

const mapDetailsFromApi = ({ job, recruiter, interviews }) => {
  const mappedJob = mapJobFromApi(job);
  const mappedInterviews = interviews || [];

  return {
    ...mappedJob,
    recruiter,
    recruiterName: recruiter?.name || '',
    recruiterEmail: recruiter?.email || '',
    recruiterPhoneNumber: recruiter?.phoneNumber || '',
    recruiterLinkedinProfile: recruiter?.linkedinProfile || '',
    interviews: mappedInterviews,
    interviewDates: mappedInterviews.map((interview) => interview.interviewDateTime),
    interviewDateTime: mappedInterviews[0]?.interviewDateTime || '',
    interviewType: mappedInterviews[0]?.interviewType || 'TECHNICAL_ROUND',
    interviewNotes: mappedInterviews[0]?.notes || '',
    interviewReminderEnabled: mappedInterviews[0]?.reminderEnabled ?? true,
  };
};

const mapJobToApi = (application) => ({
  company: application.company?.trim(),
  role: application.jobRole?.trim(),
  source: application.applicationSource || null,
  status: STATUS_TO_API[application.status] || 'APPLIED',
  appliedDate: normalizeDate(application.appliedDate),
  location: application.location || null,
  salaryMin: parseOptionalNumber(application.salaryMin),
  salaryMax: parseOptionalNumber(application.salaryMax),
  currency: application.currency || 'INR',
  notes: application.notes || null,
});

const hasAnyRecruiterData = (application) =>
  Boolean(application.recruiterName?.trim() || application.recruiterEmail?.trim());

const hasRecruiterData = (application) =>
  Boolean(application.recruiterName?.trim() && application.recruiterEmail?.trim());

const validateRelatedFields = (application) => {
  if (hasAnyRecruiterData(application) && !hasRecruiterData(application)) {
    throw new Error('Recruiter name and email are both required when adding recruiter details.');
  }
};

const mapRecruiterToApi = (application) => ({
  name: application.recruiterName?.trim(),
  email: application.recruiterEmail?.trim(),
  phoneNumber: application.recruiterPhoneNumber || null,
  linkedinProfile: application.recruiterLinkedinProfile || null,
});

const hasInterviewData = (application) => Boolean(application.interviewDateTime);

const mapInterviewToApi = (application) => ({
  interviewDateTime: application.interviewDateTime,
  interviewType: application.interviewType || 'TECHNICAL_ROUND',
  notes: application.interviewNotes || null,
  reminderEnabled: Boolean(application.interviewReminderEnabled),
});

export const jobTrackerApi = {
  getJobs: async () => {
    const jobs = await request('/api/jobs');
    return (jobs || []).map(mapJobFromApi);
  },

  getJobDetails: async (jobId) => {
    const details = await request(`/api/jobs/${jobId}/details`);
    return mapDetailsFromApi(details);
  },

  createApplication: async (application) => {
    validateRelatedFields(application);

    const job = await request('/api/jobs', {
      method: 'POST',
      body: JSON.stringify(mapJobToApi(application)),
    });
    const jobId = job.id;

    if (hasRecruiterData(application)) {
      await request(`/api/jobs/${jobId}/recruiter`, {
        method: 'POST',
        body: JSON.stringify(mapRecruiterToApi(application)),
      });
    }

    if (hasInterviewData(application)) {
      await request(`/api/jobs/${jobId}/interviews`, {
        method: 'POST',
        body: JSON.stringify(mapInterviewToApi(application)),
      });
    }

    return jobTrackerApi.getJobDetails(jobId);
  },

  updateApplication: async (application) => {
    validateRelatedFields(application);

    const jobId = application.id;
    await request(`/api/jobs/${jobId}`, {
      method: 'PUT',
      body: JSON.stringify(mapJobToApi(application)),
    });

    if (hasRecruiterData(application)) {
      const recruiterPayload = mapRecruiterToApi(application);
      if (application.recruiter?.id) {
        await request(`/api/jobs/${jobId}/recruiter`, {
          method: 'PUT',
          body: JSON.stringify(recruiterPayload),
        });
      } else {
        await request(`/api/jobs/${jobId}/recruiter`, {
          method: 'POST',
          body: JSON.stringify(recruiterPayload),
        });
      }
    } else if (application.recruiter?.id) {
      await request(`/api/jobs/${jobId}/recruiter`, { method: 'DELETE' });
    }

    const primaryInterview = application.interviews?.[0];
    if (hasInterviewData(application)) {
      const interviewPayload = mapInterviewToApi(application);
      if (primaryInterview?.id) {
        await request(`/api/interviews/${primaryInterview.id}`, {
          method: 'PUT',
          body: JSON.stringify(interviewPayload),
        });
      } else {
        await request(`/api/jobs/${jobId}/interviews`, {
          method: 'POST',
          body: JSON.stringify(interviewPayload),
        });
      }
    } else if (primaryInterview?.id) {
      await request(`/api/interviews/${primaryInterview.id}`, { method: 'DELETE' });
    }

    return jobTrackerApi.getJobDetails(jobId);
  },

  updateStatus: async (jobId, status) => {
    const job = await request(`/api/jobs/${jobId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status: STATUS_TO_API[status] || 'APPLIED' }),
    });
    return mapJobFromApi(job);
  },

  deleteApplication: (jobId) => request(`/api/jobs/${jobId}`, { method: 'DELETE' }),
};
