// Film tambahan + perbaikan rating. Tambah film baru: salin satu baris objek, ubah isinya.
// poster: "" = otomatis pakai poster ilustrasi; isi link gambar untuk poster asli.
const FILM_BARU = [
{
"title": "Pengabdi Setan",
"year": 1980,
"genres": "Horror, Indonesia",
"rating": 6.5,
"popularity": 45,
"poster": "",
"overview": "Film horror, indonesia rilisan 1980. Sinopsis lengkap belum tersedia."
},
{
"title": "Janur Kuning",
"year": 1979,
"genres": "War, History, Indonesia",
"rating": 6.8,
"popularity": 45,
"poster": "",
"overview": "Film war, history rilisan 1979. Sinopsis lengkap belum tersedia."
},
{
"title": "Pengkhianatan G30S/PKI",
"year": 1984,
"genres": "History, Drama, Indonesia",
"rating": 7.4,
"popularity": 45,
"poster": "",
"overview": "Film history, drama rilisan 1984. Sinopsis lengkap belum tersedia."
},
{
"title": "Naga Bonar",
"year": 1987,
"genres": "Comedy, Drama, Indonesia",
"rating": 7.8,
"popularity": 45,
"poster": "",
"overview": "Film comedy, drama rilisan 1987. Sinopsis lengkap belum tersedia."
},
{
"title": "Catatan Si Boy",
"year": 1987,
"genres": "Romance, Drama, Indonesia",
"rating": 6.3,
"popularity": 45,
"poster": "",
"overview": "Film romance, drama rilisan 1987. Sinopsis lengkap belum tersedia."
},
{
"title": "Badai Pasti Berlalu",
"year": 1977,
"genres": "Romance, Drama, Indonesia",
"rating": 6.7,
"popularity": 45,
"poster": "",
"overview": "Film romance, drama rilisan 1977. Sinopsis lengkap belum tersedia."
},
{
"title": "Petualangan Sherina",
"year": 2000,
"genres": "Adventure, Family, Music, Indonesia",
"rating": 7.0,
"popularity": 45,
"poster": "",
"overview": "Film adventure, family rilisan 2000. Sinopsis lengkap belum tersedia."
},
{
"title": "Eiffel I'm in Love",
"year": 2003,
"genres": "Romance, Drama, Indonesia",
"rating": 5.9,
"popularity": 45,
"poster": "",
"overview": "Film romance, drama rilisan 2003. Sinopsis lengkap belum tersedia."
},
{
"title": "Ketika Cinta Bertasbih",
"year": 2009,
"genres": "Romance, Drama, Indonesia",
"rating": 6.8,
"popularity": 45,
"poster": "",
"overview": "Film romance, drama rilisan 2009. Sinopsis lengkap belum tersedia."
},
{
"title": "Get Married",
"year": 2007,
"genres": "Comedy, Romance, Indonesia",
"rating": 6.5,
"popularity": 45,
"poster": "",
"overview": "Film comedy, romance rilisan 2007. Sinopsis lengkap belum tersedia."
},
{
"title": "The Raid 2",
"year": 2014,
"genres": "Action, Thriller, Crime, Indonesia",
"rating": 7.9,
"popularity": 45,
"poster": "",
"overview": "Film action, thriller rilisan 2014. Sinopsis lengkap belum tersedia."
},
{
"title": "Merantau",
"year": 2009,
"genres": "Action, Indonesia",
"rating": 6.9,
"popularity": 45,
"poster": "",
"overview": "Film action, indonesia rilisan 2009. Sinopsis lengkap belum tersedia."
},
{
"title": "Sang Penari",
"year": 2011,
"genres": "Drama, History, Indonesia",
"rating": 7.1,
"popularity": 45,
"poster": "",
"overview": "Film drama, history rilisan 2011. Sinopsis lengkap belum tersedia."
},
{
"title": "Soegija",
"year": 2012,
"genres": "History, Drama, Indonesia",
"rating": 7.0,
"popularity": 45,
"poster": "",
"overview": "Film history, drama rilisan 2012. Sinopsis lengkap belum tersedia."
},
{
"title": "Habibie & Ainun",
"year": 2012,
"genres": "Romance, Drama, Indonesia",
"rating": 7.5,
"popularity": 45,
"poster": "",
"overview": "Film romance, drama rilisan 2012. Sinopsis lengkap belum tersedia."
},
{
"title": "Chrisye",
"year": 2017,
"genres": "Drama, Music, Indonesia",
"rating": 7.3,
"popularity": 45,
"poster": "",
"overview": "Film drama, music rilisan 2017. Sinopsis lengkap belum tersedia."
},
{
"title": "Tabula Rasa",
"year": 2014,
"genres": "Drama, Indonesia",
"rating": 7.3,
"popularity": 45,
"poster": "",
"overview": "Film drama, indonesia rilisan 2014. Sinopsis lengkap belum tersedia."
},
{
"title": "Hafalan Shalat Delisa",
"year": 2011,
"genres": "Drama, Family, Indonesia",
"rating": 6.5,
"popularity": 45,
"poster": "",
"overview": "Film drama, family rilisan 2011. Sinopsis lengkap belum tersedia."
},
{
"title": "Perahu Kertas",
"year": 2012,
"genres": "Romance, Drama, Indonesia",
"rating": 6.8,
"popularity": 45,
"poster": "",
"overview": "Film romance, drama rilisan 2012. Sinopsis lengkap belum tersedia."
},
{
"title": "Nagabonar Jadi 2",
"year": 2007,
"genres": "Comedy, Drama, Indonesia",
"rating": 7.3,
"popularity": 45,
"poster": "",
"overview": "Film comedy, drama rilisan 2007. Sinopsis lengkap belum tersedia."
},
{
"title": "Mereka Bilang, Saya Monyet!",
"year": 2008,
"genres": "Drama, Indonesia",
"rating": 7.0,
"popularity": 45,
"poster": "",
"overview": "Film drama, indonesia rilisan 2008. Sinopsis lengkap belum tersedia."
},
{
"title": "Fiksi",
"year": 2008,
"genres": "Thriller, Drama, Indonesia",
"rating": 7.0,
"popularity": 45,
"poster": "",
"overview": "Film thriller, drama rilisan 2008. Sinopsis lengkap belum tersedia."
},
{
"title": "Radit dan Jani",
"year": 2008,
"genres": "Romance, Drama, Indonesia",
"rating": 6.5,
"popularity": 45,
"poster": "",
"overview": "Film romance, drama rilisan 2008. Sinopsis lengkap belum tersedia."
},
{
"title": "Si Doel the Movie",
"year": 2018,
"genres": "Comedy, Drama, Indonesia",
"rating": 6.8,
"popularity": 45,
"poster": "",
"overview": "Film comedy, drama rilisan 2018. Sinopsis lengkap belum tersedia."
},
{
"title": "Casablanca",
"year": 1942,
"genres": "Drama, Romance, War",
"rating": 8.5,
"popularity": 45,
"poster": "",
"overview": "Film drama, romance rilisan 1942. Sinopsis lengkap belum tersedia."
},
{
"title": "The Silence of the Lambs",
"year": 1991,
"genres": "Thriller, Crime, Horror",
"rating": 8.6,
"popularity": 45,
"poster": "",
"overview": "Film thriller, crime rilisan 1991. Sinopsis lengkap belum tersedia."
},
{
"title": "Terminator 2: Judgment Day",
"year": 1991,
"genres": "Action, Science Fiction",
"rating": 8.6,
"popularity": 45,
"poster": "",
"overview": "Film action, science fiction rilisan 1991. Sinopsis lengkap belum tersedia."
},
{
"title": "Schindler's List",
"year": 1993,
"genres": "Drama, History, War",
"rating": 9.0,
"popularity": 45,
"poster": "",
"overview": "Film drama, history rilisan 1993. Sinopsis lengkap belum tersedia."
},
{
"title": "The Shawshank Redemption",
"year": 1994,
"genres": "Drama, Crime",
"rating": 9.3,
"popularity": 45,
"poster": "",
"overview": "Film drama, crime rilisan 1994. Sinopsis lengkap belum tersedia."
},
{
"title": "Leon: The Professional",
"year": 1994,
"genres": "Crime, Thriller, Action",
"rating": 8.5,
"popularity": 45,
"poster": "",
"overview": "Film crime, thriller rilisan 1994. Sinopsis lengkap belum tersedia."
},
{
"title": "Fargo",
"year": 1996,
"genres": "Crime, Thriller, Comedy",
"rating": 8.1,
"popularity": 45,
"poster": "",
"overview": "Film crime, thriller rilisan 1996. Sinopsis lengkap belum tersedia."
},
{
"title": "The Truman Show",
"year": 1998,
"genres": "Drama, Comedy, Science Fiction",
"rating": 8.2,
"popularity": 45,
"poster": "",
"overview": "Film drama, comedy rilisan 1998. Sinopsis lengkap belum tersedia."
},
{
"title": "Amelie",
"year": 2001,
"genres": "Comedy, Romance",
"rating": 8.3,
"popularity": 45,
"poster": "",
"overview": "Film comedy, romance rilisan 2001. Sinopsis lengkap belum tersedia."
},
{
"title": "The Fellowship of the Ring",
"year": 2001,
"genres": "Fantasy, Adventure",
"rating": 8.8,
"popularity": 45,
"poster": "",
"overview": "Film fantasy, adventure rilisan 2001. Sinopsis lengkap belum tersedia."
},
{
"title": "Pan's Labyrinth",
"year": 2006,
"genres": "Fantasy, Drama, War",
"rating": 8.2,
"popularity": 45,
"poster": "",
"overview": "Film fantasy, drama rilisan 2006. Sinopsis lengkap belum tersedia."
},
{
"title": "No Country for Old Men",
"year": 2007,
"genres": "Crime, Thriller",
"rating": 8.2,
"popularity": 45,
"poster": "",
"overview": "Film crime, thriller rilisan 2007. Sinopsis lengkap belum tersedia."
},
{
"title": "WALL-E",
"year": 2008,
"genres": "Animation, Science Fiction, Family",
"rating": 8.4,
"popularity": 45,
"poster": "",
"overview": "Film animation, science fiction rilisan 2008. Sinopsis lengkap belum tersedia."
},
{
"title": "Slumdog Millionaire",
"year": 2008,
"genres": "Drama, Romance",
"rating": 8.0,
"popularity": 45,
"poster": "",
"overview": "Film drama, romance rilisan 2008. Sinopsis lengkap belum tersedia."
},
{
"title": "Up",
"year": 2009,
"genres": "Animation, Adventure, Family",
"rating": 8.3,
"popularity": 45,
"poster": "",
"overview": "Film animation, adventure rilisan 2009. Sinopsis lengkap belum tersedia."
},
{
"title": "Inglourious Basterds",
"year": 2009,
"genres": "War, Drama",
"rating": 8.4,
"popularity": 45,
"poster": "",
"overview": "Film war, drama rilisan 2009. Sinopsis lengkap belum tersedia."
},
{
"title": "Avatar",
"year": 2009,
"genres": "Science Fiction, Action, Adventure",
"rating": 7.9,
"popularity": 45,
"poster": "",
"overview": "Film science fiction, action rilisan 2009. Sinopsis lengkap belum tersedia."
},
{
"title": "District 9",
"year": 2009,
"genres": "Science Fiction, Action, Thriller",
"rating": 7.9,
"popularity": 45,
"poster": "",
"overview": "Film science fiction, action rilisan 2009. Sinopsis lengkap belum tersedia."
},
{
"title": "The Social Network",
"year": 2010,
"genres": "Drama",
"rating": 7.8,
"popularity": 45,
"poster": "",
"overview": "Film drama rilisan 2010. Sinopsis lengkap belum tersedia."
},
{
"title": "Toy Story 3",
"year": 2010,
"genres": "Animation, Family",
"rating": 8.3,
"popularity": 45,
"poster": "",
"overview": "Film animation, family rilisan 2010. Sinopsis lengkap belum tersedia."
},
{
"title": "Shutter Island",
"year": 2010,
"genres": "Mystery, Thriller",
"rating": 8.2,
"popularity": 45,
"poster": "",
"overview": "Film mystery, thriller rilisan 2010. Sinopsis lengkap belum tersedia."
},
{
"title": "The King's Speech",
"year": 2010,
"genres": "Drama, History",
"rating": 8.0,
"popularity": 45,
"poster": "",
"overview": "Film drama, history rilisan 2010. Sinopsis lengkap belum tersedia."
},
{
"title": "Drive",
"year": 2011,
"genres": "Crime, Drama",
"rating": 7.8,
"popularity": 45,
"poster": "",
"overview": "Film crime, drama rilisan 2011. Sinopsis lengkap belum tersedia."
},
{
"title": "Django Unchained",
"year": 2012,
"genres": "Drama, War",
"rating": 8.4,
"popularity": 45,
"poster": "",
"overview": "Film drama, war rilisan 2012. Sinopsis lengkap belum tersedia."
},
{
"title": "The Avengers",
"year": 2012,
"genres": "Action, Science Fiction, Adventure",
"rating": 8.0,
"popularity": 45,
"poster": "",
"overview": "Film action, science fiction rilisan 2012. Sinopsis lengkap belum tersedia."
},
{
"title": "Life of Pi",
"year": 2012,
"genres": "Adventure, Drama, Fantasy",
"rating": 7.9,
"popularity": 45,
"poster": "",
"overview": "Film adventure, drama rilisan 2012. Sinopsis lengkap belum tersedia."
},
{
"title": "Gravity",
"year": 2013,
"genres": "Science Fiction, Thriller",
"rating": 7.7,
"popularity": 45,
"poster": "",
"overview": "Film science fiction, thriller rilisan 2013. Sinopsis lengkap belum tersedia."
},
{
"title": "12 Years a Slave",
"year": 2013,
"genres": "Drama, History",
"rating": 8.1,
"popularity": 45,
"poster": "",
"overview": "Film drama, history rilisan 2013. Sinopsis lengkap belum tersedia."
},
{
"title": "The Wolf of Wall Street",
"year": 2013,
"genres": "Crime, Drama, Comedy",
"rating": 8.2,
"popularity": 45,
"poster": "",
"overview": "Film crime, drama rilisan 2013. Sinopsis lengkap belum tersedia."
},
{
"title": "Frozen",
"year": 2013,
"genres": "Animation, Family, Music",
"rating": 7.4,
"popularity": 45,
"poster": "",
"overview": "Film animation, family rilisan 2013. Sinopsis lengkap belum tersedia."
},
{
"title": "Whiplash",
"year": 2014,
"genres": "Drama, Music",
"rating": 8.5,
"popularity": 45,
"poster": "",
"overview": "Film drama, music rilisan 2014. Sinopsis lengkap belum tersedia."
},
{
"title": "Birdman",
"year": 2014,
"genres": "Drama, Comedy",
"rating": 7.7,
"popularity": 45,
"poster": "",
"overview": "Film drama, comedy rilisan 2014. Sinopsis lengkap belum tersedia."
},
{
"title": "Gone Girl",
"year": 2014,
"genres": "Mystery, Thriller, Drama",
"rating": 8.1,
"popularity": 45,
"poster": "",
"overview": "Film mystery, thriller rilisan 2014. Sinopsis lengkap belum tersedia."
},
{
"title": "Guardians of the Galaxy",
"year": 2014,
"genres": "Action, Science Fiction, Adventure",
"rating": 8.0,
"popularity": 45,
"poster": "",
"overview": "Film action, science fiction rilisan 2014. Sinopsis lengkap belum tersedia."
},
{
"title": "Mad Max: Fury Road",
"year": 2015,
"genres": "Action, Science Fiction, Adventure",
"rating": 8.1,
"popularity": 45,
"poster": "",
"overview": "Film action, science fiction rilisan 2015. Sinopsis lengkap belum tersedia."
},
{
"title": "The Revenant",
"year": 2015,
"genres": "Adventure, Drama",
"rating": 8.0,
"popularity": 45,
"poster": "",
"overview": "Film adventure, drama rilisan 2015. Sinopsis lengkap belum tersedia."
},
{
"title": "Inside Out",
"year": 2015,
"genres": "Animation, Family, Comedy",
"rating": 8.1,
"popularity": 45,
"poster": "",
"overview": "Film animation, family rilisan 2015. Sinopsis lengkap belum tersedia."
},
{
"title": "Room",
"year": 2015,
"genres": "Drama, Thriller",
"rating": 8.1,
"popularity": 45,
"poster": "",
"overview": "Film drama, thriller rilisan 2015. Sinopsis lengkap belum tersedia."
},
{
"title": "La La Land",
"year": 2016,
"genres": "Romance, Drama, Music",
"rating": 8.0,
"popularity": 45,
"poster": "",
"overview": "Film romance, drama rilisan 2016. Sinopsis lengkap belum tersedia."
},
{
"title": "Arrival",
"year": 2016,
"genres": "Science Fiction, Drama, Mystery",
"rating": 7.9,
"popularity": 45,
"poster": "",
"overview": "Film science fiction, drama rilisan 2016. Sinopsis lengkap belum tersedia."
},
{
"title": "Moonlight",
"year": 2016,
"genres": "Drama",
"rating": 7.4,
"popularity": 45,
"poster": "",
"overview": "Film drama rilisan 2016. Sinopsis lengkap belum tersedia."
},
{
"title": "Get Out",
"year": 2017,
"genres": "Horror, Mystery, Thriller",
"rating": 7.8,
"popularity": 45,
"poster": "",
"overview": "Film horror, mystery rilisan 2017. Sinopsis lengkap belum tersedia."
},
{
"title": "Dunkirk",
"year": 2017,
"genres": "War, Action, Drama",
"rating": 7.8,
"popularity": 45,
"poster": "",
"overview": "Film war, action rilisan 2017. Sinopsis lengkap belum tersedia."
},
{
"title": "Coco",
"year": 2017,
"genres": "Animation, Family, Music",
"rating": 8.4,
"popularity": 45,
"poster": "",
"overview": "Film animation, family rilisan 2017. Sinopsis lengkap belum tersedia."
},
{
"title": "Blade Runner 2049",
"year": 2017,
"genres": "Science Fiction, Drama",
"rating": 8.0,
"popularity": 45,
"poster": "",
"overview": "Film science fiction, drama rilisan 2017. Sinopsis lengkap belum tersedia."
},
{
"title": "Joker",
"year": 2019,
"genres": "Crime, Drama, Thriller",
"rating": 8.4,
"popularity": 45,
"poster": "",
"overview": "Film crime, drama rilisan 2019. Sinopsis lengkap belum tersedia."
},
{
"title": "1917",
"year": 2019,
"genres": "War, Drama",
"rating": 8.2,
"popularity": 45,
"poster": "",
"overview": "Film war, drama rilisan 2019. Sinopsis lengkap belum tersedia."
},
{
"title": "Knives Out",
"year": 2019,
"genres": "Mystery, Crime, Comedy",
"rating": 7.9,
"popularity": 45,
"poster": "",
"overview": "Film mystery, crime rilisan 2019. Sinopsis lengkap belum tersedia."
},
{
"title": "Soul",
"year": 2020,
"genres": "Animation, Family, Comedy",
"rating": 8.0,
"popularity": 45,
"poster": "",
"overview": "Film animation, family rilisan 2020. Sinopsis lengkap belum tersedia."
},
{
"title": "Nomadland",
"year": 2020,
"genres": "Drama",
"rating": 7.3,
"popularity": 45,
"poster": "",
"overview": "Film drama rilisan 2020. Sinopsis lengkap belum tersedia."
},
{
"title": "Tenet",
"year": 2020,
"genres": "Action, Science Fiction, Thriller",
"rating": 7.3,
"popularity": 45,
"poster": "",
"overview": "Film action, science fiction rilisan 2020. Sinopsis lengkap belum tersedia."
},
{
"title": "Minari",
"year": 2020,
"genres": "Drama",
"rating": 7.4,
"popularity": 45,
"poster": "",
"overview": "Film drama rilisan 2020. Sinopsis lengkap belum tersedia."
}
];
// Rating manual untuk film lama yang belum punya rating (pakai judul persis). Diisi dari perkiraan nilai IMDb.
const RATING_FIX = {"Dune": 8.0, "Spider-Man No Way Home": 8.2, "No Time to Die": 7.3, "Shang-Chi and the Legend of the Ten Rings": 7.4, "The Suicide Squad": 7.2, "Free Guy": 7.1, "The French Dispatch": 7.1, "Encanto": 7.2, "The Mitchells vs the Machines": 7.6, "A Quiet Place Part II": 7.2, "The Green Knight": 6.6, "Nobody": 7.4, "Cruella": 7.3, "Eternals": 6.3, "The Last Duel": 7.4, "Everything Everywhere All at Once": 7.8, "Top Gun Maverick": 8.2, "The Batman": 7.8, "Avatar The Way of Water": 7.6, "Black Panther Wakanda Forever": 6.7, "The Banshees of Inisherin": 7.7, "RRR": 7.8, "Elvis": 7.3, "Puss in Boots The Last Wish": 7.9, "Turning Red": 7.0, "The Menu": 7.2, "Bullet Train": 7.3, "Glass Onion A Knives Out Mystery": 7.1, "All Quiet on the Western Front": 7.8, "Doctor Strange in the Multiverse of Madness": 6.9, "Oppenheimer": 8.3, "Barbie": 6.8, "Spider-Man Across the Spider-Verse": 8.5, "The Super Mario Bros Movie": 7.0, "Guardians of the Galaxy Vol 3": 7.9, "John Wick Chapter 4": 7.7, "The Holdovers": 7.9, "Poor Things": 7.8};
