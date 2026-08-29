import {
  ApiResponse,
  CeremonyInfo,
  CreateRsvpRequest,
  CreateWishRequest,
  GraduationWish,
  GuestRsvp,
  PaginatedResult,
  SummaryStats,
} from "@/types";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://phucgraduation.runasp.net/api";

export const fallbackCeremony: CeremonyInfo = {
  id: "ceremony-default",
  graduateName: "Đỗ Ngọc Linh",
  graduateTitle: "Tân Cử Nhân Quản trị Kinh doanh",
  degree: "Cử Nhân Digital Marketing",
  major: "Digital Marketing",
  universityName: "Trường Đại học FPT Đà Nẵng",
  faculty: "Khoa Quản trị Kinh Doanh",
  ceremonyDateTime: "2026-09-12T09:00:00+07:00",
  venueName: "Trường Đại học FPT Đà Nẵng",
  hall: "Khuôn viên Trường Đại học FPT Đà Nẵng",
  address: "Trường Đại học FPT Đà Nẵng",
  googleMapUrl:
    "https://www.google.com/maps/place/%C4%90%E1%BA%A1i+h%E1%BB%8Dc+FPT+%C4%90%C3%A0+N%E1%BA%B5ng/@15.9688859,108.258311,17z/data=!3m1!4b1!4m6!3m5!1s0x3142116949840599:0x365b35580f52e8d5!8m2!3d15.9688859!4d108.2608913!16s%2Fg%2F11fl0yz7tc?entry=ttu&g_ep=EgoyMDI2MDgyNi4wIKXMDSoASAFQAw%3D%3D",
  dressCode: "Lịch sự / Tươi sáng",
  contactPhone: "090 117 3665",
  contactEmail: "linhdn6304@gmail.com",
  welcomeQuote:
    "Bốn năm, một hành trình, vô vàn kỷ niệm. Hôm nay, Linh chính thức bước sang một chương mới của hành trình trưởng thành. Và Linh muốn khoảnh khắc này có sự hiện diện của những người đã luôn yêu thương, đồng hành và góp mặt trong hành trình của mình. Hẹn bạn tại Lễ Tốt nghiệp, cùng Linh chung vui và lưu giữ một ngày thật đặc biệt nhé!",
};

export async function fetchCeremonyInfo(): Promise<CeremonyInfo> {
  try {
    const res = await fetch(`${API_BASE_URL}/ceremony`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error("Failed to fetch ceremony info");
    const json: ApiResponse<CeremonyInfo> = await res.json();
    return json.data || fallbackCeremony;
  } catch {
    return fallbackCeremony;
  }
}

export async function fetchSummaryStats(): Promise<SummaryStats> {
  try {
    const res = await fetch(`${API_BASE_URL}/ceremony/stats`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Failed to fetch stats");
    const json: ApiResponse<SummaryStats> = await res.json();
    return (
      json.data || {
        totalRsvps: 18,
        totalConfirmedGuests: 26,
        totalWishes: 12,
        totalLikes: 48,
      }
    );
  } catch {
    return {
      totalRsvps: 18,
      totalConfirmedGuests: 26,
      totalWishes: 12,
      totalLikes: 48,
    };
  }
}

export async function submitRsvp(
  data: CreateRsvpRequest
): Promise<ApiResponse<GuestRsvp>> {
  try {
    const res = await fetch(`${API_BASE_URL}/rsvp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch {
    const mockCode = "LINH" + Math.floor(100 + Math.random() * 900);
    return {
      success: true,
      message: "Xác nhận tham dự thành công!",
      data: {
        id: "mock-" + Date.now(),
        fullName: data.fullName,
        email: data.email,
        phoneNumber: data.phoneNumber,
        attendanceStatus: data.attendanceStatus,
        numberOfGuests: data.numberOfGuests,
        notes: data.notes,
        checkInCode: mockCode,
        isCheckedIn: false,
        createdAt: new Date().toISOString(),
      },
    };
  }
}

export async function fetchWishes(
  page = 1,
  pageSize = 12
): Promise<PaginatedResult<GraduationWish>> {
  try {
    const res = await fetch(
      `${API_BASE_URL}/wishes?pageNumber=${page}&pageSize=${pageSize}`,
      { cache: "no-store" }
    );
    if (!res.ok) throw new Error("Failed to fetch wishes");
    const json: ApiResponse<PaginatedResult<GraduationWish>> = await res.json();
    if (json.data) return json.data;
  } catch {}

  return {
    items: [
      {
        id: "w1",
        senderName: "Chị Phương Sún",
        relationship: "Chị gái",
        message:
          "Chúc mừng em gái tốt nghiệp xuất sắc! Luôn tự tin, rạng rỡ và thành công trên con đường tương lai nhé!",
        avatarBgColor: "#3b82f6",
        emoji: "🎓",
        likesCount: 18,
        createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
      },
      {
        id: "w2",
        senderName: "Hội Bạn Thân AOF",
        relationship: "Bạn Đại Học",
        message:
          "Chúc mừng cô gái tài chính! Chúc Linh luôn xinh đẹp, thành công và mãi giữ nụ cười toả nắng nhé!",
        avatarBgColor: "#ec4899",
        emoji: "💐",
        likesCount: 25,
        createdAt: new Date(Date.now() - 3600000 * 6).toISOString(),
      },
      {
        id: "w3",
        senderName: "Gia Đình",
        relationship: "Gia đình",
        message:
          "Cả nhà luôn tự hào về con gái. Chúc con một hành trình mới ngập tràn niềm vui và may mắn!",
        avatarBgColor: "#eab308",
        emoji: "💖",
        likesCount: 32,
        createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
      },
    ],
    pageNumber: 1,
    pageSize: 10,
    totalCount: 3,
    totalPages: 1,
    hasPreviousPage: false,
    hasNextPage: false,
  };
}

export async function submitWish(
  data: CreateWishRequest
): Promise<ApiResponse<GraduationWish>> {
  try {
    const res = await fetch(`${API_BASE_URL}/wishes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch {
    return {
      success: true,
      message: "Gửi lời chúc thành công!",
      data: {
        id: "wish-" + Date.now(),
        senderName: data.senderName,
        relationship: data.relationship,
        message: data.message,
        avatarBgColor: data.avatarBgColor || "#3b82f6",
        emoji: data.emoji || "🎓",
        likesCount: 0,
        createdAt: new Date().toISOString(),
      },
    };
  }
}

export async function likeWish(
  id: string
): Promise<ApiResponse<GraduationWish>> {
  try {
    const res = await fetch(`${API_BASE_URL}/wishes/${id}/like`, {
      method: "POST",
    });
    return await res.json();
  } catch {
    return {
      success: true,
      message: "Liked",
    };
  }
}

export async function fetchAllRsvps(
  page = 1,
  pageSize = 50
): Promise<PaginatedResult<GuestRsvp>> {
  try {
    const res = await fetch(
      `${API_BASE_URL}/rsvp?pageNumber=${page}&pageSize=${pageSize}`,
      { cache: "no-store" }
    );
    if (!res.ok) throw new Error("Failed to fetch RSVPs");
    const json: ApiResponse<PaginatedResult<GuestRsvp>> = await res.json();
    if (json.data) return json.data;
  } catch {}

  return {
    items: [],
    pageNumber: 1,
    pageSize: 50,
    totalCount: 0,
    totalPages: 1,
    hasPreviousPage: false,
    hasNextPage: false,
  };
}

export async function checkInGuest(
  checkInCode: string
): Promise<ApiResponse<GuestRsvp>> {
  try {
    const res = await fetch(`${API_BASE_URL}/rsvp/check-in`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ checkInCode }),
    });
    return await res.json();
  } catch {
    return {
      success: false,
      message: "Không thể kết nối đến máy chủ.",
    };
  }
}
