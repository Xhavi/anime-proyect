using Microsoft.EntityFrameworkCore;

namespace Nebula.Api;

internal static class MorevnaDemo {
    private const string Slug = "morevna";
    private const string LicenseUrl = "https://creativecommons.org/licenses/by-sa/4.0/";

    internal static async Task SeedAsync(CatalogDb db) {
        await using var transaction = await db.Database.BeginTransactionAsync();
        if (await db.Animes.AnyAsync(anime => anime.Slug == Slug)) return;

        db.Animes.Add(new Anime {
            Slug = Slug,
            Title = "Morevna",
            Description = "Anime independiente de ciencia ficción que reimagina un cuento eslavo en un mundo de motociclistas y robots. Episodios de Morevna Project bajo CC BY-SA 4.0.",
            Genre = "Ciencia ficción",
            Year = 2016,
            Episodes = [
                new Episode {
                    Number = 3, Title = "La mansión de Morevna", IsPublished = true,
                    Sources = [
                        Source(3, "Wikimedia Commons", "direct", "1080p", "Inglés",
                            "https://upload.wikimedia.org/wikipedia/commons/a/a7/Morevna_Episode_3.0.2_%28English%29.webm"),
                        Source(3, "YouTube", "embed", "Automática", "Inglés",
                            "https://www.youtube-nocookie.com/embed/ecVv2IB7f5k")
                    ]
                },
                new Episode {
                    Number = 4, Title = "Death(Less)", IsPublished = true,
                    Sources = [
                        Source(4, "Internet Archive", "direct", "HD", "Ruso",
                            "https://archive.org/download/morevna-ep4/morevna-4.0.1-ru-hq.mp4"),
                        Source(4, "YouTube", "embed", "Automática", "Inglés",
                            "https://www.youtube-nocookie.com/embed/PqEY8hsCNcs")
                    ]
                }
            ]
        });

        await db.SaveChangesAsync();
        await transaction.CommitAsync();
    }

    private static VideoSource Source(int episode, string provider, string kind, string quality, string language, string url) => new() {
        Provider = provider, Kind = kind, Quality = quality, Url = url, DistributionAuthorized = true,
        Credit = new VideoSourceCredit {
            Language = language, Attribution = "Morevna Project · Konstantin Dmitriev y equipo",
            License = "CC BY-SA 4.0", LicenseUrl = LicenseUrl,
            WorkUrl = $"https://morevnaproject.org/anime/episode-{episode}/"
        }
    };
}
