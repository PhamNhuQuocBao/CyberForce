export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

export interface CtfEventSummary {
  id: string;
  slug: string;
  title: string;
  description: string;
  startsAt: string;
  endsAt: string;
}
export interface CtfEventDetail extends CtfEventSummary {
  frozen: boolean;
  joined: boolean;
  solvedIds: string[];
  challenges: Array<{
    id: string;
    title: string;
    description: string;
    points: number;
    orderIndex: number;
  }>;
}
export interface CtfScoreboard {
  frozen: boolean;
  freezeAt: string | null;
  entries: Array<{
    rank: number;
    username: string;
    score: number;
    reachedAt: string | null;
    solved: number;
  }>;
}
export const ctfApi = {
  list: () => request<{ success: true; data: CtfEventSummary[] }>('/ctf/events'),
  get: (slug: string, token?: string) =>
    request<{ success: true; data: CtfEventDetail }>(
      `/ctf/events/${encodeURIComponent(slug)}`,
      token ? { headers: { Authorization: `Bearer ${token}` } } : {},
    ),
  scoreboard: (slug: string) =>
    request<{ success: true; data: CtfScoreboard }>(
      `/ctf/events/${encodeURIComponent(slug)}/scoreboard`,
    ),
  join: (slug: string, token: string) =>
    request<{ success: true; data: { joined: boolean } }>(
      `/ctf/events/${encodeURIComponent(slug)}/join`,
      { method: 'POST', headers: { Authorization: `Bearer ${token}` } },
    ),
  submit: (slug: string, challengeId: string, answer: string, token: string) =>
    request<{
      success: true;
      data: { status: 'accepted' | 'incorrect' | 'duplicate'; points: number; frozen: boolean };
    }>(
      `/ctf/events/${encodeURIComponent(slug)}/challenges/${encodeURIComponent(challengeId)}/submit`,
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ answer }),
      },
    ),
};

export type CmsKind = 'paths' | 'modules' | 'rooms' | 'tasks' | 'questions';
export type CmsStatus = 'draft' | 'published' | 'archived';
export interface CmsItem {
  id: string;
  title?: string;
  questionText?: string;
  slug?: string;
  status: CmsStatus;
  updatedAt: string;
  pathId?: string;
  moduleId?: string;
  roomId?: string;
  taskId?: string;
  [key: string]: unknown;
}

export interface CreatorQuestion {
  id: string;
  taskId: string;
  questionText: string;
  flagType: 'static' | 'regex' | 'dynamic_hmac';
  flagPattern: string | null;
  answerConfigured: boolean;
  pointsReward: number;
  hintTiers: unknown;
  status: CmsStatus;
  updatedAt: string;
}
export interface CreatorTask {
  id: string;
  roomId: string;
  title: string;
  taskOrder: number;
  contentMdx: string;
  skillTags: Array<
    | 'web'
    | 'network'
    | 'binary'
    | 'crypto'
    | 'forensics'
    | 'windows_ad'
    | 'defensive'
    | 'cloud_devsecops'
  >;
  status: CmsStatus;
  updatedAt: string;
  questions: CreatorQuestion[];
}
export interface CreatorAttachment {
  id: string;
  filename: string;
  mimeType: string;
  sizeBytes: number;
  createdAt: string;
}
export interface CreatorRoom extends CmsItem {
  pathId: string;
  moduleId: string;
  title: string;
  slug: string;
  description: string | null;
  difficulty: string;
  roomType: string;
  isFree: boolean;
  pointsReward: number;
  estimatedMinutes: number;
  orderIndex: number;
  prerequisiteRoomId: string | null;
  requiredForCapstone: boolean;
  targetTemplateSpec: {
    image?: string;
    cpuMillicores?: number;
    memoryMb?: number;
    ports?: number[];
  };
  reviewStatus: 'editing' | 'pending_review' | 'changes_requested' | 'rejected' | 'approved';
  reviewFeedback: string | null;
  tasks: CreatorTask[];
  creatorAttachments: CreatorAttachment[];
}
export interface CreatorTestStatus {
  instanceId: string | null;
  targetIp: string | null;
  status: string;
  expiresAt: string | null;
  validRevision: boolean;
  verifiedQuestionIds: string[];
  verifiedCount: number;
  requiredCount: number;
  passed: boolean;
}

const creatorEndpoint = (id: string) => `/creator/rooms/${encodeURIComponent(id)}`;
const auth = (token: string) => ({ Authorization: `Bearer ${token}` });
export const creatorApi = {
  catalog: (token: string) =>
    request<{
      success: true;
      data: Array<{ id: string; title: string; modules: Array<{ id: string; title: string }> }>;
    }>('/creator/catalog', { headers: auth(token) }),
  list: (token: string) =>
    request<{ success: true; data: CreatorRoom[] }>('/creator/rooms', { headers: auth(token) }),
  get: (id: string, token: string) =>
    request<{ success: true; data: CreatorRoom }>(creatorEndpoint(id), { headers: auth(token) }),
  create: (data: Record<string, unknown>, token: string) =>
    request<{ success: true; data: CreatorRoom }>('/creator/rooms', {
      method: 'POST',
      headers: auth(token),
      body: JSON.stringify(data),
    }),
  update: (id: string, version: string, data: Record<string, unknown>, token: string) =>
    request<{ success: true; data: CreatorRoom }>(creatorEndpoint(id), {
      method: 'PUT',
      headers: auth(token),
      body: JSON.stringify({ version, data }),
    }),
  createTask: (id: string, data: Record<string, unknown>, token: string) =>
    request<{ success: true; data: CreatorRoom }>(`${creatorEndpoint(id)}/tasks`, {
      method: 'POST',
      headers: auth(token),
      body: JSON.stringify(data),
    }),
  updateTask: (
    id: string,
    taskId: string,
    version: string,
    data: Record<string, unknown>,
    token: string,
  ) =>
    request<{ success: true; data: CreatorRoom }>(`${creatorEndpoint(id)}/tasks/${taskId}`, {
      method: 'PUT',
      headers: auth(token),
      body: JSON.stringify({ version, data }),
    }),
  createQuestion: (id: string, data: Record<string, unknown>, token: string) =>
    request<{ success: true; data: CreatorRoom }>(`${creatorEndpoint(id)}/questions`, {
      method: 'POST',
      headers: auth(token),
      body: JSON.stringify(data),
    }),
  updateQuestion: (
    id: string,
    questionId: string,
    version: string,
    data: Record<string, unknown>,
    token: string,
  ) =>
    request<{ success: true; data: CreatorRoom }>(
      `${creatorEndpoint(id)}/questions/${questionId}`,
      { method: 'PUT', headers: auth(token), body: JSON.stringify({ version, data }) },
    ),
  upload: (id: string, file: File, token: string) =>
    request<{ success: true; data: CreatorAttachment }>(
      `${creatorEndpoint(id)}/attachments?${new URLSearchParams({ filename: file.name, mime: file.type || 'application/octet-stream' })}`,
      {
        method: 'POST',
        headers: { ...auth(token), 'Content-Type': 'application/octet-stream' },
        body: file,
      },
    ),
  removeAttachment: (id: string, fileId: string, token: string) =>
    request<{ success: true }>(`${creatorEndpoint(id)}/attachments/${fileId}`, {
      method: 'DELETE',
      headers: auth(token),
    }),
  async download(id: string, fileId: string, token: string) {
    const current = tokenExpiresSoon(token) ? await refreshSession() : token;
    const response = await fetch(`${API_BASE_URL}${creatorEndpoint(id)}/attachments/${fileId}`, {
      headers: auth(current),
      credentials: 'include',
    });
    if (!response.ok) throw new ApiError(response.status, 'Không tải được tệp đính kèm.');
    return response.blob();
  },
  testStatus: (id: string, token: string) =>
    request<{ success: true; data: CreatorTestStatus }>(`${creatorEndpoint(id)}/test`, {
      headers: auth(token),
    }),
  startTest: (id: string, token: string) =>
    request<{ success: true; data: CreatorTestStatus }>(`${creatorEndpoint(id)}/test`, {
      method: 'POST',
      headers: auth(token),
    }),
  stopTest: (id: string, token: string) =>
    request<{ success: true; data: CreatorTestStatus }>(`${creatorEndpoint(id)}/test`, {
      method: 'DELETE',
      headers: auth(token),
    }),
  checkFlag: (id: string, questionId: string, answer: string, token: string) =>
    request<{ success: true; data: CreatorTestStatus & { correct: boolean } }>(
      `${creatorEndpoint(id)}/test/flags/${questionId}`,
      { method: 'POST', headers: auth(token), body: JSON.stringify({ answer }) },
    ),
  terminalTicket: (id: string, token: string) =>
    request<{ success: true; data: { ticket: string } }>(
      `${creatorEndpoint(id)}/test/terminal-ticket`,
      { method: 'POST', headers: auth(token) },
    ),
  submit: (id: string, token: string) =>
    request<{ success: true; data: { reviewStatus: string } }>(
      `${creatorEndpoint(id)}/submit-review`,
      { method: 'POST', headers: auth(token) },
    ),
  queue: (token: string) =>
    request<{
      success: true;
      data: Array<{
        id: string;
        title: string;
        slug: string;
        reviewSubmittedAt: string;
        creator: { username: string };
        tasks: CreatorTask[];
      }>;
    }>('/admin/creator-reviews', { headers: auth(token) }),
  decide: (
    id: string,
    decision: 'approved' | 'changes_requested' | 'rejected',
    feedback: string,
    token: string,
  ) =>
    request<{ success: true; data: { status: string; reviewStatus: string } }>(
      `/admin/creator-reviews/${id}/decision`,
      { method: 'POST', headers: auth(token), body: JSON.stringify({ decision, feedback }) },
    ),
};

export const cmsApi = {
  list(
    kind: CmsKind,
    token: string,
    query: {
      page?: number;
      search?: string;
      status?: string;
      parentId?: string;
      limit?: number;
    } = {},
  ) {
    const params = new URLSearchParams();
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== '') params.set(key, String(value));
    });
    return request<{
      success: true;
      data: { items: CmsItem[]; page: number; limit: number; total: number; totalPages: number };
    }>(`/admin/cms/${kind}?${params}`, { headers: { Authorization: `Bearer ${token}` } });
  },
  get(kind: CmsKind, id: string, token: string) {
    return request<{ success: true; data: CmsItem }>(`/admin/cms/${kind}/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  },
  create(kind: CmsKind, data: Record<string, unknown>, token: string) {
    return request<{ success: true; data: CmsItem }>(`/admin/cms/${kind}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  },
  update(kind: CmsKind, id: string, version: string, data: Record<string, unknown>, token: string) {
    return request<{ success: true; data: CmsItem }>(`/admin/cms/${kind}/${id}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ version, data }),
    });
  },
  status(kind: CmsKind, id: string, version: string, status: CmsStatus, token: string) {
    return request<{ success: true; data: CmsItem }>(`/admin/cms/${kind}/${id}/status`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ version, status }),
    });
  },
  delete(kind: CmsKind, id: string, version: string, token: string) {
    return request<{ success: true }>(`/admin/cms/${kind}/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ version }),
    });
  },
};

export interface VpnStatus {
  configured: boolean;
  address?: string;
  createdAt?: string;
  rotatedAt?: string;
}

export interface VpnConfiguration {
  address: string;
  fileName: string;
  configuration: string;
}

export interface UserProfile {
  id: string;
  email: string;
  username: string;
  certificateName?: string | null;
  avatarUrl: string | null;
  role: string;
  expPoints: number;
  rankTier: string;
  streakDays: number;
  timezone?: string | null;
  lastStreakDate?: string | null;
  streakBonusPercent?: number;
  streakBonusUntil?: string | null;
  bio?: string | null;
  specialty?: string | null;
  isPublic?: boolean;
  lastActiveAt?: string;
  createdAt: string;
}

export interface SkillTelemetry {
  web: number;
  network: number;
  binary: number;
  crypto: number;
  forensics: number;
  windows_ad: number;
  defensive: number;
  cloud_devsecops: number;
}

export type SkillAxis = keyof SkillTelemetry;
export interface OrgAnalytics {
  organization: { id: string; name: string; slug: string };
  selectedGroupId: string | null;
  groups: Array<{ id: string; name: string }>;
  memberCount: number;
  hasActivity: boolean;
  availableExp: SkillTelemetry;
  averages: SkillTelemetry;
  belowBenchmark: SkillTelemetry;
  gaps: Array<{
    skill: SkillAxis;
    average: number;
    belowBenchmarkPercent: number;
    paths: Array<{ id: string; title: string; slug: string }>;
  }>;
  page: number;
  limit: number;
  totalPages: number;
  members: Array<{
    userId: string;
    username: string;
    displayName: string;
    groupId: string | null;
    groupName: string | null;
    skillExp: SkillTelemetry;
    scores: SkillTelemetry;
    overall: number;
  }>;
  generatedAt: string;
}

export interface BadgeItem {
  id: string;
  name: string;
  description: string;
  icon: string;
  isUnlocked: boolean;
  unlockedAt?: string;
}

export interface CertificateItem {
  code: string;
  title: string;
  scorePercentage: number;
  issuedAt: string;
  verificationHash: string;
}

export interface LearningPathProgress {
  title: string;
  completionPercentage: number;
  completedRooms: number;
  totalRooms: number;
}

export interface UserDossierResponse {
  isPublic: boolean;
  isSelf: boolean;
  username: string;
  avatarUrl?: string | null;
  rankTier?: string;
  nextRankTier?: string | null;
  nextRankExp?: number | null;
  expPoints?: number;
  streakDays?: number;
  timezone?: string | null;
  bio?: string | null;
  specialty?: string | null;
  memberSince?: string;
  labsCleared?: number;
  telemetry?: SkillTelemetry;
  badges?: BadgeItem[];
  certificates?: CertificateItem[];
  completedPaths?: LearningPathProgress[];
  email?: string;
}

export interface UpdateProfileInput {
  bio?: string | null;
  specialty?: string;
  isPublic?: boolean;
  avatarUrl?: string | null;
  timezone?: string;
}

export interface AuthSuccessResponse {
  success: true;
  message?: string;
  data: {
    user: UserProfile;
    accessToken: string;
    isNewUser?: boolean;
  };
}

export interface ApiErrorResponse {
  success: false;
  error: {
    message: string;
    code: string;
    statusCode: number;
    details?: {
      remainingSeconds?: number;
      remainingAttempts?: number;
      attemptedProvider?: string;
      [key: string]: unknown;
    };
  };
}

export class ApiError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public code: string = 'API_ERROR',
    public details?: Record<string, unknown>,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

let refreshPromise: Promise<string> | null = null;

export async function refreshSession(): Promise<string> {
  if (!refreshPromise) {
    refreshPromise = (async () => {
      const { useAuthStore } = await import('./auth-store');
      const originalVersion = useAuthStore.getState().sessionVersion;
      try {
        const result = await authApi.refresh();
        if (useAuthStore.getState().sessionVersion !== originalVersion) {
          throw new ApiError(401, 'Phiên đăng nhập đã thay đổi.', 'SESSION_CHANGED');
        }
        useAuthStore.getState().setAuth(result.data.user, result.data.accessToken);
        return result.data.accessToken;
      } catch (error) {
        if (
          error instanceof ApiError &&
          error.statusCode === 401 &&
          useAuthStore.getState().sessionVersion === originalVersion
        ) {
          useAuthStore.getState().clearAuth();
        }
        throw error;
      }
    })().finally(() => {
      refreshPromise = null;
    });
  }
  return refreshPromise;
}

function tokenExpiresSoon(token: string): boolean {
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    return typeof payload.exp === 'number' && payload.exp * 1000 <= Date.now() + 30_000;
  } catch {
    return false;
  }
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers = new Headers(options.headers);

  if (options.body != null && !headers.has('Content-Type') && !(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }

  const authenticated = headers.has('Authorization') && endpoint !== '/auth/logout';
  if (authenticated) {
    const { useAuthStore } = await import('./auth-store');
    const token = useAuthStore.getState().accessToken || headers.get('Authorization')!.slice(7);
    headers.set(
      'Authorization',
      `Bearer ${tokenExpiresSoon(token) ? await refreshSession() : token}`,
    );
  }

  let res = await fetch(url, {
    ...options,
    headers,
    credentials: 'include', // Include HTTP-only cookies
  });

  if (res.status === 401 && authenticated) {
    const { useAuthStore } = await import('./auth-store');
    const currentToken = useAuthStore.getState().accessToken;
    const sentToken = headers.get('Authorization')!.slice(7);
    const token =
      currentToken && currentToken !== sentToken ? currentToken : await refreshSession();
    headers.set('Authorization', `Bearer ${token}`);
    res = await fetch(url, { ...options, headers, credentials: 'include' });
    if (res.status === 401) {
      const { useAuthStore } = await import('./auth-store');
      useAuthStore.getState().clearAuth();
    }
  }

  const json = await res.json().catch(() => ({}));

  if (!res.ok) {
    const errorData = (json as ApiErrorResponse).error || {
      message: res.statusText || 'An unexpected error occurred',
      code: 'REQUEST_FAILED',
      statusCode: res.status,
    };
    throw new ApiError(res.status, errorData.message, errorData.code, errorData.details);
  }

  return json as T;
}

export const authApi = {
  async refresh() {
    return request<AuthSuccessResponse>('/auth/refresh', { method: 'POST', body: '{}' });
  },

  async register(data: { email: string; username: string; password: string }) {
    return request<AuthSuccessResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async login(data: { email: string; password: string }) {
    return request<AuthSuccessResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async getMe(accessToken: string) {
    return request<{ success: true; data: UserProfile }>('/auth/me', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
  },

  async logout(accessToken?: string) {
    return request<{ success: true }>('/auth/logout', {
      method: 'POST',
      headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
    });
  },

  async getOAuthUrl(provider: 'github' | 'google', redirectUri?: string) {
    const params = new URLSearchParams();
    if (redirectUri) params.set('redirect_uri', redirectUri);
    const queryString = params.toString() ? `?${params.toString()}` : '';

    return request<{
      success: true;
      data: { url: string; state: string; provider: string };
    }>(`/auth/oauth/${provider}/url${queryString}`, {
      method: 'GET',
    });
  },

  async exchangeOAuthCallback(
    provider: 'github' | 'google',
    data: { code: string; state: string; codeVerifier?: string; redirectUri?: string },
  ) {
    return request<AuthSuccessResponse>(`/auth/oauth/${provider}/callback`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async initiateAccountLinking(pendingLinkToken: string) {
    return request<{ success: true; message: string; data: { otpSent: boolean; email: string } }>(
      '/auth/link/send-otp',
      {
        method: 'POST',
        body: JSON.stringify({ pendingLinkToken }),
      },
    );
  },

  async verifyLinkPassword(pendingLinkToken: string, password: string) {
    return request<AuthSuccessResponse>('/auth/link/verify-password', {
      method: 'POST',
      body: JSON.stringify({ pendingLinkToken, password }),
    });
  },

  async verifyLinkOtp(pendingLinkToken: string, otp: string) {
    return request<AuthSuccessResponse>('/auth/link/verify-otp', {
      method: 'POST',
      body: JSON.stringify({ pendingLinkToken, otp }),
    });
  },

  async linkAccount(data: {
    pendingLinkToken: string;
    method?: 'password' | 'otp';
    password?: string;
    otp?: string;
  }) {
    return request<AuthSuccessResponse>('/auth/link-account', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};

export const userApi = {
  async getProfile(username: string, accessToken?: string) {
    return request<{ success: true; data: UserDossierResponse }>(
      `/users/${encodeURIComponent(username)}/profile`,
      {
        method: 'GET',
        headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
      },
    );
  },

  async updateProfile(data: UpdateProfileInput, accessToken: string) {
    return request<{ success: true; message: string; data: UserProfile }>('/users/me/profile', {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${accessToken}` },
      body: JSON.stringify(data),
    });
  },
};

export interface RoleRequestItem {
  id: string;
  userId: string;
  requestedRole: string;
  status: 'pending' | 'approved' | 'rejected';
  motivation: string;
  specialty: string;
  portfolioUrl?: string | null;
  reviewerId?: string | null;
  rejectionReason?: string | null;
  reviewedAt?: string | null;
  createdAt: string;
  updatedAt: string;
  user?: {
    id: string;
    username: string;
    email: string;
    avatarUrl?: string | null;
    role: string;
    rankTier: string;
    expPoints: number;
  };
  reviewer?: {
    id: string;
    username: string;
    avatarUrl?: string | null;
  };
}

export const rolesApi = {
  async submitCreatorRequest(
    data: { motivation: string; specialty: string; portfolioUrl?: string },
    accessToken: string,
  ) {
    return request<{ success: true; message: string; data: RoleRequestItem }>(
      '/roles/request-creator',
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${accessToken}` },
        body: JSON.stringify(data),
      },
    );
  },

  async getMyRequests(accessToken: string) {
    return request<{ success: true; data: RoleRequestItem[] }>('/roles/my-requests', {
      method: 'GET',
      headers: { Authorization: `Bearer ${accessToken}` },
    });
  },

  async getAdminRequests(
    params: { status?: string; page?: number; limit?: number },
    accessToken: string,
  ) {
    const search = new URLSearchParams();
    if (params.status) search.set('status', params.status);
    if (params.page) search.set('page', String(params.page));
    if (params.limit) search.set('limit', String(params.limit));

    const qs = search.toString() ? `?${search.toString()}` : '';
    return request<{
      success: true;
      data: RoleRequestItem[];
      pagination: { total: number; page: number; limit: number; totalPages: number };
    }>(`/admin/roles/requests${qs}`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${accessToken}` },
    });
  },

  async reviewRequest(
    data: { requestId: string; action: 'approve' | 'reject'; rejectionReason?: string },
    accessToken: string,
  ) {
    return request<{
      success: true;
      message: string;
      data: { request: RoleRequestItem; user: UserProfile };
    }>('/admin/roles/review', {
      method: 'POST',
      headers: { Authorization: `Bearer ${accessToken}` },
      body: JSON.stringify(data),
    });
  },

  async assignUserRole(data: { userId: string; role: string }, accessToken: string) {
    return request<{ success: true; message: string; data: UserProfile }>(
      '/admin/users/assign-role',
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${accessToken}` },
        body: JSON.stringify(data),
      },
    );
  },
};

export interface PathListItem {
  isEnrolled: boolean;
  enrolledAt: string | null;
  id: string;
  title: string;
  slug: string;
  description: string | null;
  difficultyLevel: string;
  category: string;
  estimatedHours: number;
  iconUrl: string | null;
  orderIndex: number;
  modulesCount: number;
  roomsCount: number;
  totalPointsReward: number;
  earnedPoints: number;
  completedRoomsCount: number;
  progressPercentage: number;
  status: 'not_started' | 'in_progress' | 'mastered';
  nextUpRoom: {
    id: string;
    slug: string;
    title: string;
    orderIndex: number;
    moduleName: string;
  } | null;
}

export interface PathRoomPrerequisite {
  requiredRoomId: string | null;
  requiredRoomTitle: string | null;
  requiredRoomSlug: string | null;
  isSatisfied: boolean;
  prerequisiteProgress: {
    completedQuestions: number;
    totalQuestions: number;
    percentage: number;
  } | null;
}

export interface PathRoomDetail {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  difficulty: string;
  pointsReward: number;
  estimatedMinutes: number;
  isFree: boolean;
  orderIndex: number;
  moduleName: string;
  moduleOrder: number;
  taskCount: number;
  questionCount: number;
  status: 'completed' | 'in_progress' | 'available' | 'locked';
  userProgress: {
    completedQuestions: number;
    totalQuestions: number;
    percentage: number;
  };
  prerequisite: PathRoomPrerequisite;
}

export interface PathModuleDetail {
  moduleName: string;
  moduleOrder: number;
  roomsCount: number;
  completedRoomsCount: number;
  rooms: PathRoomDetail[];
}

export interface PathDetailResponse {
  isEnrolled: boolean;
  enrolledAt: string | null;
  id: string;
  title: string;
  slug: string;
  description: string | null;
  difficultyLevel: string;
  category: string;
  estimatedHours: number;
  iconUrl: string | null;
  orderIndex: number;
  totalTrackExp: number;
  totalRoomsCount: number;
  completedRoomsCount: number;
  userTrackExp: number;
  progressPercentage: number;
  status: 'not_started' | 'in_progress' | 'mastered';
  isCapstoneUnlocked: boolean;
  nextUpRoom: {
    id: string;
    slug: string;
    title: string;
    orderIndex: number;
    moduleName: string;
  } | null;
  modules: PathModuleDetail[];
}

export const pathsApi = {
  async listPaths(
    params?: { category?: string; difficulty?: string; search?: string },
    accessToken?: string | null,
  ) {
    const searchParams = new URLSearchParams();
    if (params?.category && params.category !== 'all')
      searchParams.set('category', params.category);
    if (params?.difficulty) searchParams.set('difficulty', params.difficulty);
    if (params?.search) searchParams.set('search', params.search);

    const qs = searchParams.toString() ? `?${searchParams.toString()}` : '';
    const headers: Record<string, string> = {};
    if (accessToken) {
      headers.Authorization = `Bearer ${accessToken}`;
    }

    return request<{ success: true; data: PathListItem[] }>(`/paths${qs}`, {
      method: 'GET',
      headers,
    });
  },

  async getPath(slug: string, accessToken?: string | null) {
    const headers: Record<string, string> = {};
    if (accessToken) {
      headers.Authorization = `Bearer ${accessToken}`;
    }

    return request<{ success: true; data: PathDetailResponse }>(
      `/paths/${encodeURIComponent(slug)}`,
      {
        method: 'GET',
        headers,
      },
    );
  },

  async enroll(slug: string, accessToken: string) {
    return request<{
      success: true;
      message: string;
      data: {
        pathId: string;
        title: string;
        slug: string;
        isEnrolled: boolean;
        enrolledAt: string;
        nextUpRoom: PathDetailResponse['nextUpRoom'];
      };
    }>(`/paths/${encodeURIComponent(slug)}/enroll`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${accessToken}` },
    });
  },
};

export interface RoomCatalogItem {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  difficulty: string;
  roomType: 'walkthrough' | 'challenge';
  estimatedMinutes: number;
  pointsReward: number;
  isFree: boolean;
  hasLab: boolean;
  path: { slug: string; title: string } | null;
}

export const roomCatalogApi = {
  list(
    params: {
      search?: string;
      difficulty?: string;
      type?: 'walkthrough' | 'challenge';
      hasLab?: boolean;
      free?: boolean;
      page?: number;
      pageSize?: number;
    } = {},
  ) {
    const search = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== '') search.set(key, String(value));
    }
    return request<{
      success: true;
      data: { items: RoomCatalogItem[]; page: number; pageSize: number; total: number };
    }>(`/rooms?${search}`);
  },
};

export interface RoomDetail {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  difficulty: string;
  roomType: string;
  estimatedMinutes: number;
  pointsReward: number;
  hasLab: boolean;
  path: { title: string; slug: string } | null;
  totalQuestions: number;
  completedQuestions: number;
  attachments: Array<{ id: string; filename: string; mimeType: string; sizeBytes: number }>;
  tasks: Array<{
    id: string;
    title: string;
    order: number;
    content: string;
    questions: Array<{ id: string; text: string; pointsReward: number; isCompleted: boolean }>;
  }>;
}

export interface LabSession {
  instanceId: string;
  status: string;
  targetIp: string;
  expiresAt: string;
  remainingSeconds: number;
  extensionCount: number;
  maxExtensions: number;
}

export const vpnApi = {
  statusTicket(token: string) {
    return request<{ success: true; data: { ticket: string; expiresInSeconds: number } }>(
      '/vpn/status-ticket',
      { method: 'POST', headers: { Authorization: `Bearer ${token}` } },
    );
  },
  status(token: string) {
    return request<{ success: true; data: VpnStatus }>('/vpn/status', {
      headers: { Authorization: `Bearer ${token}` },
    });
  },
  create(token: string) {
    return request<{ success: true; data: VpnConfiguration }>('/vpn/config/download', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
  },
  regenerate(token: string) {
    return request<{ success: true; data: VpnConfiguration }>('/vpn/config/regenerate', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
  },
};

export const roomsApi = {
  async downloadAttachment(slug: string, fileId: string, token: string) {
    const current = tokenExpiresSoon(token) ? await refreshSession() : token;
    const response = await fetch(
      `${API_BASE_URL}/rooms/${encodeURIComponent(slug)}/attachments/${fileId}`,
      { headers: auth(current), credentials: 'include' },
    );
    if (!response.ok) throw new ApiError(response.status, 'Không tải được tệp đính kèm.');
    return response.blob();
  },
  getRoom(slug: string, accessToken: string) {
    return request<{ success: true; data: RoomDetail }>(`/rooms/${encodeURIComponent(slug)}`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
  },
  currentLab(slug: string, accessToken: string) {
    return request<{ success: true; data: LabSession }>(`/rooms/${encodeURIComponent(slug)}/lab`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
  },
  spawnLab(slug: string, accessToken: string) {
    return request<{ success: true; data: LabSession }>(
      `/rooms/${encodeURIComponent(slug)}/spawn`,
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${accessToken}` },
      },
    );
  },
  stopLab(slug: string, accessToken: string) {
    return request<{ success: true; data: { instanceId: string; status: string } }>(
      `/rooms/${encodeURIComponent(slug)}/stop`,
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${accessToken}` },
      },
    );
  },
  extendLab(slug: string, accessToken: string) {
    return request<{
      success: true;
      data: Pick<
        LabSession,
        | 'instanceId'
        | 'expiresAt'
        | 'remainingSeconds'
        | 'extensionCount'
        | 'maxExtensions'
        | 'status'
      >;
    }>(`/rooms/${encodeURIComponent(slug)}/extend`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${accessToken}` },
    });
  },
  terminalTicket(slug: string, accessToken: string) {
    return request<{ success: true; data: { ticket: string; expiresInSeconds: number } }>(
      `/rooms/${encodeURIComponent(slug)}/terminal-ticket`,
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${accessToken}` },
      },
    );
  },
  attackBoxStatus(slug: string, accessToken: string) {
    return request<{ success: true; data: { running: boolean } }>(
      `/rooms/${encodeURIComponent(slug)}/attackbox`,
      { headers: { Authorization: `Bearer ${accessToken}` } },
    );
  },
  startAttackBox(slug: string, accessToken: string) {
    return request<{ success: true; data: { running: boolean } }>(
      `/rooms/${encodeURIComponent(slug)}/attackbox`,
      { method: 'POST', headers: { Authorization: `Bearer ${accessToken}` } },
    );
  },
  stopAttackBox(slug: string, accessToken: string) {
    return request<{ success: true; data: { running: boolean } }>(
      `/rooms/${encodeURIComponent(slug)}/attackbox`,
      { method: 'DELETE', headers: { Authorization: `Bearer ${accessToken}` } },
    );
  },
  attackBoxTicket(slug: string, accessToken: string) {
    return request<{ success: true; data: { ticket: string; expiresInSeconds: number } }>(
      `/rooms/${encodeURIComponent(slug)}/attackbox/ticket`,
      { method: 'POST', headers: { Authorization: `Bearer ${accessToken}` } },
    );
  },
};

export interface KothArena {
  id: string;
  status: string;
  startsAt: string;
  endsAt: string;
  room: { title: string; slug: string };
  participantCount?: number;
  participants?: Array<{ userId: string; username: string }>;
  isParticipant: boolean;
  vpnReady?: boolean;
  targetIp?: string | null;
}

export interface KothScore {
  userId: string;
  username: string;
  score: number;
}

export const kothApi = {
  createLobby(roomId: string, instanceId: string, token: string) {
    return request<{ success: true; data: { id: string } }>('/koth/lobbies', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ roomId, instanceId }),
    });
  },
  list(token: string) {
    return request<{ success: true; data: KothArena[] }>('/koth/matches', {
      headers: { Authorization: `Bearer ${token}` },
    });
  },
  detail(id: string, token: string) {
    return request<{ success: true; data: KothArena }>(`/koth/matches/${encodeURIComponent(id)}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  },
  join(id: string, token: string) {
    return request<{ success: true; data: KothArena }>(
      `/koth/matches/${encodeURIComponent(id)}/join`,
      { method: 'POST', headers: { Authorization: `Bearer ${token}` } },
    );
  },
  scoreboard(id: string, token: string) {
    return request<{ success: true; data: KothScore[] }>(
      `/koth/matches/${encodeURIComponent(id)}/scoreboard`,
      { headers: { Authorization: `Bearer ${token}` } },
    );
  },
  ticket(id: string, token: string) {
    return request<{ success: true; data: { ticket: string } }>(
      `/koth/matches/${encodeURIComponent(id)}/scoreboard-ticket`,
      { method: 'POST', headers: { Authorization: `Bearer ${token}` } },
    );
  },
};

export interface SubmissionResult {
  questionId: string;
  isCorrect: boolean;
  alreadyCompleted: boolean;
  pointsEarned: number;
  totalExp: number;
  rankTier: string;
  rankUp: { previousRank: string; newRank: string; badgeIds: string[] } | null;
  streakDays: number;
  lastStreakDate: string | null;
  badgeUnlocked: 'streak_7' | 'streak_30' | null;
  bonusPercent: number;
  bonusUntil: string | null;
}

export const submissionsApi = {
  submit(taskId: string, questionId: string, answer: string, accessToken: string) {
    return request<{ success: true; data: SubmissionResult }>(
      `/tasks/${encodeURIComponent(taskId)}/submit`,
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${accessToken}` },
        body: JSON.stringify({ questionId, answer }),
      },
    );
  },
};

export interface QuestionHintsState {
  questionId: string;
  isCompleted: boolean;
  pointsAvailable: number;
  hints: Array<{
    tier: number;
    unlocked: boolean;
    available: boolean;
    cost: number;
    content?: string;
  }>;
}

export const hintsApi = {
  get(questionId: string, accessToken: string) {
    return request<{ success: true; data: QuestionHintsState }>(
      `/questions/${encodeURIComponent(questionId)}/hints`,
      { headers: { Authorization: `Bearer ${accessToken}` } },
    );
  },
  unlock(questionId: string, tier: number, expectedCost: number, accessToken: string) {
    return request<{ success: true; data: QuestionHintsState }>(
      `/questions/${encodeURIComponent(questionId)}/hints/${tier}`,
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${accessToken}` },
        body: JSON.stringify({ expectedCost }),
      },
    );
  },
};

export interface ExamEligibility {
  enrolled: boolean;
  completed: number;
  total: number;
  eligible: boolean;
  missing: { slug: string; title: string }[];
}

export interface ExamOverview {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  path: { title: string; slug: string };
  durationHours: number;
  passingScore: number;
  totalPoints: number;
  targetCount: number;
  eligibility: ExamEligibility;
  activeSession: { id: string; status: string; expiresAt: string } | null;
  retryAt: string | null;
}

export interface ExamSessionView {
  id: string;
  exam: { slug: string; title: string; passingScore: number };
  status: 'provisioning' | 'running' | 'finished' | 'expired' | 'failed';
  startedAt: string;
  expiresAt: string;
  finishedAt: string | null;
  serverTime: string;
  score: number;
  totalPoints: number;
  targets: { id: string; name: string; targetIp: string }[] | null;
  objectives: {
    id: string;
    targetId: string;
    title: string;
    description: string;
    points: number;
  }[];
  submissions: { objectiveId: string; createdAt: string }[];
  passed: boolean | null;
}

export type CertificateStatus =
  | { status: 'ineligible' | 'pending' | 'retrying' | 'needs_name'; nextAttemptAt?: string }
  | { status: 'issued'; code: string; issuedAt: string; signingKeyId: string };

export const examsApi = {
  list(token: string) {
    return request<{
      success: true;
      data: Omit<ExamOverview, 'activeSession' | 'retryAt' | 'totalPoints' | 'targetCount'>[];
    }>('/exams', { headers: { Authorization: `Bearer ${token}` } });
  },
  get(slug: string, token: string) {
    return request<{ success: true; data: ExamOverview }>(`/exams/${encodeURIComponent(slug)}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  },
  start(slug: string, certificateName: string, token: string) {
    return request<{ success: true; data: ExamSessionView }>(
      `/exams/${encodeURIComponent(slug)}/start`,
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify({ consent: true, certificateName }),
      },
    );
  },
  session(id: string, token: string) {
    return request<{ success: true; data: ExamSessionView }>(
      `/exams/sessions/${encodeURIComponent(id)}`,
      { headers: { Authorization: `Bearer ${token}` } },
    );
  },
  submit(id: string, objectiveId: string, answer: string, token: string) {
    return request<{
      success: true;
      data: { accepted: boolean; alreadySubmitted: boolean; score: number };
    }>(`/exams/sessions/${encodeURIComponent(id)}/flags`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ objectiveId, answer }),
    });
  },
  finish(id: string, token: string) {
    return request<{ success: true; data: ExamSessionView }>(
      `/exams/sessions/${encodeURIComponent(id)}/finish`,
      { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: '{}' },
    );
  },
  certificate(id: string, token: string) {
    return request<{ success: true; data: CertificateStatus }>(
      `/exams/sessions/${encodeURIComponent(id)}/certificate`,
      { headers: { Authorization: `Bearer ${token}` } },
    );
  },
  confirmCertificateName(id: string, certificateName: string, token: string) {
    return request<{ success: true; data: CertificateStatus }>(
      `/exams/sessions/${encodeURIComponent(id)}/certificate-name`,
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify({ certificateName }),
      },
    );
  },
  async downloadCertificate(id: string, token: string) {
    let currentToken = tokenExpiresSoon(token) ? await refreshSession() : token;
    let response = await fetch(
      `${API_BASE_URL}/exams/sessions/${encodeURIComponent(id)}/certificate/pdf`,
      { headers: { Authorization: `Bearer ${currentToken}` }, credentials: 'include' },
    );
    if (response.status === 401) {
      currentToken = await refreshSession();
      response = await fetch(
        `${API_BASE_URL}/exams/sessions/${encodeURIComponent(id)}/certificate/pdf`,
        { headers: { Authorization: `Bearer ${currentToken}` }, credentials: 'include' },
      );
    }
    if (!response.ok) throw new Error('Không tải được chứng chỉ. Vui lòng thử lại.');
    return response.blob();
  },
};

export const orgApi = {
  list: (token: string) =>
    request<{ success: true; data: Array<{ id: string; name: string; slug: string }> }>(
      '/org/organizations',
      { headers: auth(token) },
    ),
  analytics: (orgId: string, groupId: string | null, page: number, token: string) =>
    request<{ success: true; data: OrgAnalytics }>(
      `/org/organizations/${encodeURIComponent(orgId)}/analytics?page=${page}&limit=50${groupId ? `&groupId=${encodeURIComponent(groupId)}` : ''}`,
      { headers: auth(token) },
    ),
  async export(orgId: string, groupId: string | null, format: 'csv' | 'pdf', token: string) {
    const endpoint = `/org/organizations/${encodeURIComponent(orgId)}/analytics.${format}${groupId ? `?groupId=${encodeURIComponent(groupId)}` : ''}`;
    let currentToken = tokenExpiresSoon(token) ? await refreshSession() : token;
    let response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: auth(currentToken),
      credentials: 'include',
    });
    if (response.status === 401) {
      currentToken = await refreshSession();
      response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: auth(currentToken),
        credentials: 'include',
      });
    }
    if (!response.ok) throw new Error('Không tải được báo cáo.');
    return response.blob();
  },
};
