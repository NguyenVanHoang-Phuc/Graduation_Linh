using Domain.Entities;
using Domain.Enums;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Persistence;

public class GraduationDbContext : DbContext
{
    public DbSet<GuestRsvp> GuestRsvps => Set<GuestRsvp>();
    public DbSet<GraduationWish> GraduationWishes => Set<GraduationWish>();
    public DbSet<CeremonySetting> CeremonySettings => Set<CeremonySetting>();

    public GraduationDbContext(DbContextOptions<GraduationDbContext> options) : base(options)
    {
    }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(GraduationDbContext).Assembly);
    }

    public async Task SeedAsync()
    {
        var existingCeremony = await CeremonySettings.FirstOrDefaultAsync();
        if (existingCeremony == null)
        {
            var defaultCeremony = new CeremonySetting
            {
                GraduateName = "Đỗ Ngọc Linh",
                GraduateTitle = "Tân Cử Nhân Quản trị Kinh doanh",
                Degree = "Cử Nhân Digital Marketing",
                Major = "Digital Marketing",
                UniversityName = "Trường Đại học FPT Đà Nẵng",
                Faculty = "Khoa Quản trị Kinh Doanh",
                CeremonyDateTime = new DateTime(2026, 9, 12, 9, 0, 0, DateTimeKind.Unspecified), // 09:00 AM Vietnam Time
                VenueName = "Trường Đại học FPT Đà Nẵng",
                Hall = "Khuôn viên Trường Đại học FPT Đà Nẵng",
                Address = "Trường Đại học FPT Đà Nẵng",
                GoogleMapUrl = "https://www.google.com/maps/place/%C4%90%E1%BA%A1i+h%E1%BB%8Dc+FPT+%C4%90%C3%A0+N%E1%BA%B5ng/@15.9688859,108.258311,17z/data=!3m1!4b1!4m6!3m5!1s0x3142116949840599:0x365b35580f52e8d5!8m2!3d15.9688859!4d108.2608913!16s%2Fg%2F11fl0yz7tc?entry=ttu&g_ep=EgoyMDI2MDgyNi4wIKXMDSoASAFQAw%3D%3D",
                DressCode = "Lịch sự / Tươi sáng",
                ContactPhone = "090 117 3665",
                ContactEmail = "linhdn6304@gmail.com",
                WelcomeQuote = "Bốn năm, một hành trình, vô vàn kỷ niệm. Hôm nay, Linh chính thức bước sang một chương mới của hành trình trưởng thành. Và Linh muốn khoảnh khắc này có sự hiện diện của những người đã luôn yêu thương, đồng hành và góp mặt trong hành trình của mình. Hẹn bạn tại Lễ Tốt nghiệp, cùng Linh chung vui và lưu giữ một ngày thật đặc biệt nhé!"
            };

            await CeremonySettings.AddAsync(defaultCeremony);
        }
        else
        {
            existingCeremony.GraduateName = "Đỗ Ngọc Linh";
            existingCeremony.GraduateTitle = "Tân Cử Nhân Quản trị Kinh doanh";
            existingCeremony.Degree = "Cử Nhân Digital Marketing";
            existingCeremony.Major = "Digital Marketing";
            existingCeremony.UniversityName = "Trường Đại học FPT Đà Nẵng";
            existingCeremony.Faculty = "Khoa Quản trị Kinh Doanh";
            existingCeremony.CeremonyDateTime = new DateTime(2026, 9, 12, 9, 0, 0, DateTimeKind.Unspecified); // 09:00 AM Vietnam Time
            existingCeremony.VenueName = "Trường Đại học FPT Đà Nẵng";
            existingCeremony.Hall = "Khuôn viên Trường Đại học FPT Đà Nẵng";
            existingCeremony.Address = "Trường Đại học FPT Đà Nẵng";
            existingCeremony.GoogleMapUrl = "https://www.google.com/maps/place/%C4%90%E1%BA%A1i+h%E1%BB%8Dc+FPT+%C4%90%C3%A0+N%E1%BA%B5ng/@15.9688859,108.258311,17z/data=!3m1!4b1!4m6!3m5!1s0x3142116949840599:0x365b35580f52e8d5!8m2!3d15.9688859!4d108.2608913!16s%2Fg%2F11fl0yz7tc?entry=ttu&g_ep=EgoyMDI2MDgyNi4wIKXMDSoASAFQAw%3D%3D";
            existingCeremony.DressCode = "Lịch sự / Tươi sáng";
            existingCeremony.ContactPhone = "090 117 3665";
            existingCeremony.ContactEmail = "linhdn6304@gmail.com";
            existingCeremony.WelcomeQuote = "Bốn năm, một hành trình, vô vàn kỷ niệm. Hôm nay, Linh chính thức bước sang một chương mới của hành trình trưởng thành. Và Linh muốn khoảnh khắc này có sự hiện diện của những người đã luôn yêu thương, đồng hành và góp mặt trong hành trình của mình. Hẹn bạn tại Lễ Tốt nghiệp, cùng Linh chung vui và lưu giữ một ngày thật đặc biệt nhé!";
            existingCeremony.AgendaJson = null;
            existingCeremony.MemoriesJson = null;
            CeremonySettings.Update(existingCeremony);
        }

        await SaveChangesAsync();
    }
}
