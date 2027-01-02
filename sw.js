const CACHE_NAME = "cnoc-manor-pwa-v36";
const SHELL_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

const PRECACHE_ASSETS = [
  "./assets/Audio/Music_Act2Wing_Illusion.mp3",
  "./assets/Audio/Music_Act2Wing_Reality.mp3",
  "./assets/Audio/Music_Lab_Illusion.mp3",
  "./assets/Audio/Music_Lab_Reality.mp3",
  "./assets/Audio/Music_Bedroom_Illusion.mp3",
  "./assets/Audio/Music_Bedroom_Reality.mp3",
  "./assets/Audio/Music_Entrance_Illusion.mp3",
  "./assets/Audio/Music_Entrance_Reality.mp3",
  "./assets/Audio/Music_KitchenCellar_Illusion.mp3",
  "./assets/Audio/Music_KitchenCellar_Reality.mp3",
  "./assets/Audio/Music_Library_Illusion.mp3",
  "./assets/Audio/Music_Library_Reality.mp3",
  "./assets/Audio/Music_SecretBasement_CarnivalAwake.mp3",
  "./assets/Audio/Music_SecretBasement_Illusion.mp3",
  "./assets/Audio/Music_SecretBasement_Reality.mp3",
  "./assets/Audio/Music_Title_Illusion.mp3",
  "./assets/Audio/Music_Title_Reality.mp3",
  "./assets/Audio/Voices/Athor_AnneauUnique.mp3",
  "./assets/Audio/Voices/Athor_BesoinIndice.mp3",
  "./assets/Audio/Voices/Athor_BrasEnOs.mp3",
  "./assets/Audio/Voices/Athor_CaPique.mp3",
  "./assets/Audio/Voices/Athor_ClicQuelquePart.mp3",
  "./assets/Audio/Voices/Athor_CouteUnBras.mp3",
  "./assets/Audio/Voices/Athor_Dentier.mp3",
  "./assets/Audio/Voices/Athor_DiffMoyen.mp3",
  "./assets/Audio/Voices/Athor_DoigtPartout.mp3",
  "./assets/Audio/Voices/Athor_EtrangeMaison.mp3",
  "./assets/Audio/Voices/Athor_FantomePortraits.mp3",
  "./assets/Audio/Voices/Athor_GrenouilleRapide.mp3",
  "./assets/Audio/Voices/Athor_IdleClick.mp3",
  "./assets/Audio/Voices/Athor_IdleFrigidaire.mp3",
  "./assets/Audio/Voices/Athor_IntroMoche.mp3",
  "./assets/Audio/Voices/Athor_ManoirBizarre.mp3",
  "./assets/Audio/Voices/Athor_MotDePasse.mp3",
  "./assets/Audio/Voices/Athor_Nocturne.mp3",
  "./assets/Audio/Voices/Athor_Odeur.mp3",
  "./assets/Audio/Voices/Athor_OdeurDePieds.mp3",
  "./assets/Audio/Voices/Athor_PassageSecret.mp3",
  "./assets/Audio/Voices/Athor_PueLesPieds.mp3",
  "./assets/Audio/Voices/Athor_RetrouveTim.mp3",
  "./assets/Audio/Voices/Athor_SourireInquietant.mp3",
  "./assets/Audio/Voices/Athor_ToucherATout.mp3",
  "./assets/Audio/Voices/Athor_TutMalEcrit.mp3",
  "./assets/Audio/Voices/Athor_TutPaillasson.mp3",
  "./assets/Audio/Voices/Athor_TutPasNoel.mp3",
  "./assets/Audio/Voices/Athor_TutPasRepartir.mp3",
  "./assets/Audio/Voices/Cnoc_BazarAffaires.mp3",
  "./assets/Audio/Voices/Cnoc_DiffDifficile.mp3",
  "./assets/Audio/Voices/Cnoc_FuisPauvreFou.mp3",
  "./assets/Audio/Voices/Cnoc_InfiniteReplique.mp3",
  "./assets/Audio/Voices/Cnoc_LaMayo.mp3",
  "./assets/Audio/Voices/Cnoc_LaMayo2.mp3",
  "./assets/Audio/Voices/Cnoc_Moche.mp3",
  "./assets/Audio/Voices/Cnoc_MortAssuree.mp3",
  "./assets/Audio/Voices/Cnoc_OnMange.mp3",
  "./assets/Audio/Voices/Cnoc_OuiMotDePasse.mp3",
  "./assets/Audio/Voices/Cnoc_PasDitMotDePasse.mp3",
  "./assets/Audio/Voices/Cnoc_PasLa.mp3",
  "./assets/Audio/Voices/Cnoc_PasLaGrille1.mp3",
  "./assets/Audio/Voices/Cnoc_PasLaGrille2.mp3",
  "./assets/Audio/Voices/Cnoc_PasLaGrille3.mp3",
  "./assets/Audio/Voices/Cnoc_PasLaGrille4.mp3",
  "./assets/Audio/Voices/Cnoc_Perdu.mp3",
  "./assets/Audio/Voices/Cnoc_Prout.mp3",
  "./assets/Audio/Voices/Cnoc_Tenebre.mp3",
  "./assets/Audio/Voices/Cnoc_TouchePasMonNez.mp3",
  "./assets/Audio/Voices/Cnoc_TouchePasMonNez2.mp3",
  "./assets/Audio/Voices/Tim_AfficheRoyaume.mp3",
  "./assets/Audio/Voices/Tim_AfficheSuite.mp3",
  "./assets/Audio/Voices/Tim_Biceps.mp3",
  "./assets/Audio/Voices/Tim_BougieIkea.mp3",
  "./assets/Audio/Voices/Tim_CaCoule.mp3",
  "./assets/Audio/Voices/Tim_CaCouleEncore.mp3",
  "./assets/Audio/Voices/Tim_CaMeGratte.mp3",
  "./assets/Audio/Voices/Tim_ClickNimporteOu.mp3",
  "./assets/Audio/Voices/Tim_DiffFacile.mp3",
  "./assets/Audio/Voices/Tim_EcranCinema.mp3",
  "./assets/Audio/Voices/Tim_EditionOriginale.mp3",
  "./assets/Audio/Voices/Tim_ExploserLabo.mp3",
  "./assets/Audio/Voices/Tim_FaireQuelqueChose.mp3",
  "./assets/Audio/Voices/Tim_FeuChambre.mp3",
  "./assets/Audio/Voices/Tim_GoutBizarre.mp3",
  "./assets/Audio/Voices/Tim_IntroMignon.mp3",
  "./assets/Audio/Voices/Tim_Joli.mp3",
  "./assets/Audio/Voices/Tim_LivreRoyaume.mp3",
  "./assets/Audio/Voices/Tim_MonCairn.mp3",
  "./assets/Audio/Voices/Tim_Observe.mp3",
  "./assets/Audio/Voices/Tim_OhNon.mp3",
  "./assets/Audio/Voices/Tim_Oups.mp3",
  "./assets/Audio/Voices/Tim_PasPasseLoin.mp3",
  "./assets/Audio/Voices/Tim_PassageSecret.mp3",
  "./assets/Audio/Voices/Tim_PerduAthor.mp3",
  "./assets/Audio/Voices/Tim_Raler.mp3",
  "./assets/Audio/Voices/Tim_SaisPasQuoiFaire.mp3",
  "./assets/Audio/Voices/Tim_SalleCinema.mp3",
  "./assets/Audio/Voices/Tim_SecuriteZero.mp3",
  "./assets/Audio/Voices/Tim_TellementJolie.mp3",
  "./assets/Audio/Voices/Tim_TropBas.mp3",
  "./assets/Audio/Voices/Tim_TrouveMotDePasse.mp3",
  "./assets/Audio/Voices/Tim_TutManiaque.mp3",
  "./assets/Audio/Voices/Tim_TutPaillasson.mp3",
  "./assets/Audio/Voices/Tim_TutPorteEntree.mp3",
  "./assets/Audio/Voices/Tim_TutPostIt.mp3",
  "./assets/Audio/Voices/Tim_TutVeste.mp3",
  "./assets/Characters/BandanaKid/BandanaKid_Idle.png",
  "./assets/Characters/BandanaKid/BandanaKid_Interact.png",
  "./assets/Characters/BandanaKid/BandanaKid_Talk.png",
  "./assets/Characters/BandanaKid/BandanaKid_WalkBack.png",
  "./assets/Characters/BandanaKid/BandanaKid_WalkFront.png",
  "./assets/Characters/BandanaKid/BandanaKid_WalkSide.png",
  "./assets/Characters/OldMan/OldMan_Idle.png",
  "./assets/Characters/OldMan/OldMan_Interact.png",
  "./assets/Characters/OldMan/OldMan_Talk.png",
  "./assets/Characters/OldMan/OldMan_WalkBack.png",
  "./assets/Characters/OldMan/OldMan_WalkFront.png",
  "./assets/Characters/OldMan/OldMan_WalkSide.png",
  "./assets/Characters/Redhead/Redhead_Idle.png",
  "./assets/Characters/Redhead/Redhead_Interact.png",
  "./assets/Characters/Redhead/Redhead_Talk.png",
  "./assets/Characters/Redhead/Redhead_WalkBack.png",
  "./assets/Characters/Redhead/Redhead_WalkFront.png",
  "./assets/Characters/Redhead/Redhead_WalkSide.png",
  "./assets/Props/Prop_Acid_Reality.png",
  "./assets/Props/Prop_AppleNoSugar_Illusion.png",
  "./assets/Props/Prop_AppleNoSugar_Reality.png",
  "./assets/Props/Prop_AstralKey_Illusion.png",
  "./assets/Props/Prop_AstralKey_Reality.png",
  "./assets/Props/Prop_Basin_Illusion.png",
  "./assets/Props/Prop_Basin_Reality.png",
  "./assets/Props/Prop_BathBucketEmpty_Illusion.png",
  "./assets/Props/Prop_BathFrog_Blink.png",
  "./assets/Props/Prop_BathFrog_Idle.png",
  "./assets/Props/Prop_BathFrog_Jump.png",
  "./assets/Props/Prop_BathFrog_Splat.png",
  "./assets/Props/Prop_BedroomRugLifted_Reality.png",
  "./assets/Props/Prop_BedroomTrapdoorOpen_Illusion.png",
  "./assets/Props/Prop_CandyApple_Illusion.png",
  "./assets/Props/Prop_Caramel_Illusion.png",
  "./assets/Props/Prop_Caramel_Reality.png",
  "./assets/Props/Prop_CarouselGear.png",
  "./assets/Props/Prop_CellarCeilingNoArm_Illusion.png",
  "./assets/Props/Prop_CellarGrateEmpty_Illusion.png",
  "./assets/Props/Prop_ChargedPrism_Illusion.png",
  "./assets/Props/Prop_ChargedPrism_Reality.png",
  "./assets/Props/Prop_CinemaBattery.png",
  "./assets/Props/Prop_ClayPot_Illusion.png",
  "./assets/Props/Prop_ClayPot_Reality.png",
  "./assets/Props/Prop_CnocFlex_Mirror.png",
  "./assets/Props/Prop_DiscoWig.png",
  "./assets/Props/Prop_DustBrush.png",
  "./assets/Props/Prop_Elixir_Illusion.png",
  "./assets/Props/Prop_FootOdor_Illusion.png",
  "./assets/Props/Prop_Fragment_Illusion.png",
  "./assets/Props/Prop_Fragment_Reality.png",
  "./assets/Props/Prop_FrozenKey_Illusion.png",
  "./assets/Props/Prop_FrozenKey_Reality.png",
  "./assets/Props/Prop_GroomGlove_Illusion.png",
  "./assets/Props/Prop_GroomGlove_Reality.png",
  "./assets/Props/Prop_GymStumpNoAxe_Reality.png",
  "./assets/Props/Prop_Key_Illusion.png",
  "./assets/Props/Prop_Key_Reality.png",
  "./assets/Props/Prop_KitchenSpatula.png",
  "./assets/Props/Prop_LeechSoap_Illusion.png",
  "./assets/Props/Prop_LeechSoap_Reality.png",
  "./assets/Props/Prop_Lens_Illusion.png",
  "./assets/Props/Prop_Lens_Reality.png",
  "./assets/Props/Prop_LibraryLadderForeground_Reality.png",
  "./assets/Props/Prop_LibraryStatueOpen_Illusion.png",
  "./assets/Props/Prop_LibraryStatueOpen_Reality.png",
  "./assets/Props/Prop_LibraryRedGrimoire_Illusion.png",
  "./assets/Props/Prop_LibraryRunicLever_Reality.png",
  "./assets/Props/Prop_MagicRabbit.png",
  "./assets/Props/Prop_Medallion_Illusion.png",
  "./assets/Props/Prop_Medallion_Reality.png",
  "./assets/Props/Prop_Mouse_Illusion.png",
  "./assets/Props/Prop_Mouse_Reality.png",
  "./assets/Props/Prop_PasswordNote_Illusion.png",
  "./assets/Props/Prop_LockerKey.png",
  "./assets/Props/Prop_BrassPlug.png",
  "./assets/Props/Prop_NectarShaker_Illusion.png",
  "./assets/Props/Prop_CedarLog.png",
  "./assets/Props/Prop_GiantTweezers_Reality.png",
  "./assets/Props/Prop_GiantTweezers_Illusion.png",
  "./assets/Props/Prop_SkeletonKey_Illusion.png",
  "./assets/Props/Prop_SkeletonKey_Reality.png",
  "./assets/Props/Prop_RoyalBowtie_Reality.png",
  "./assets/Props/Prop_RoyalBowtie_Illusion.png",
  "./assets/Props/Prop_DivaKit_Illusion.png",
  "./assets/Props/Prop_RunicComb_Illusion.png",
  "./assets/Props/Prop_GoldWeight_Reality.png",
  "./assets/Props/Prop_OvenMitt_Illusion.png",
  "./assets/Props/Prop_CrystalLens.png",
  "./assets/Props/Prop_OpticalKit.png",
  "./assets/Props/Prop_Stardust.png",
  "./assets/Props/Prop_TutorialKeyLeft.png",
  "./assets/Props/Prop_TutorialKeyRight.png",
  "./assets/Props/Prop_TutorialKeyWhole.png",
  "./assets/Props/Prop_StoneWeight.png",
  "./assets/Props/Prop_PasswordNote_Reality.png",
  "./assets/Props/Prop_Popcorn_Reality.png",
  "./assets/Props/Prop_Ring_Illusion.png",
  "./assets/Props/Prop_Ring_Reality.png",
  "./assets/Props/Prop_SealAlchemy_Illusion.png",
  "./assets/Props/Prop_SealAlchemy_Reality.png",
  "./assets/Props/Prop_SealBath_Illusion.png",
  "./assets/Props/Prop_SealBath_Reality.png",
  "./assets/Props/Prop_SealGym_Reality.png",
  "./assets/Props/Prop_SealHair_Illusion.png",
  "./assets/Props/Prop_SealHair_Reality.png",
  "./assets/Props/Prop_SealLibrary_Reality.png",
  "./assets/Props/Prop_SealPunch_Illusion.png",
  "./assets/Props/Prop_SealPunch_Reality.png",
  "./assets/Props/Prop_SkeletonArm_Illusion.png",
  "./assets/Props/Prop_SkeletonArm_Reality.png",
  "./assets/Props/Prop_Spattine_Illusion.png",
  "./assets/Props/Prop_Spattine_Reality.png",
  "./assets/Props/Prop_SpiderYarn_Illusion.png",
  "./assets/Props/Prop_SpiderYarn_Reality.png",
  "./assets/Props/Prop_StarCheese_Reality.png",
  "./assets/Props/Prop_Token_Illusion.png",
  "./assets/Props/Prop_Token_Reality.png",
  "./assets/Props/Prop_AngrySpider_Illusion.png",
  "./assets/Props/Prop_AthorSooty.png",
  "./assets/Props/Prop_BathTabletOff_Reality.png",
  "./assets/Props/Prop_CarnivalChestOpen_Illusion.png",
  "./assets/Props/Prop_GymPunchBagKO_Illusion.png",
  "./assets/Props/Prop_LabSkeletonHeadless_Illusion.png",
  "./assets/Props/Prop_LabSkeletonSkull_Illusion.png",
  "./assets/Props/Prop_SalonBadgerNoGlove_Reality.png",
  "./assets/Props/Prop_SalonBadgerStand_Reality.png",
  "./assets/Props/Prop_SalonDryerEmpty_Reality.png",
  "./assets/Props/Prop_SalonDryerHood_Reality.png",
  "./assets/Props/Prop_SalonFoxElvis_Reality.png",
  "./assets/Props/Prop_SalonGargoyleDiva_Illusion.png",
  "./assets/Props/Prop_TimBuffAsterix.png",
  "./assets/Props/Prop_WoodAxe.png",
  "./assets/Rooms/Bathroom_Illusion.jpeg",
  "./assets/Rooms/Bathroom_Reality.jpeg",
  "./assets/Rooms/Bedroom_Illusion.jpeg",
  "./assets/Rooms/Bedroom_Reality.jpeg",
  "./assets/Rooms/Cellar_Illusion.jpeg",
  "./assets/Rooms/Cellar_Reality.jpeg",
  "./assets/Rooms/Corridor_Illusion.jpeg",
  "./assets/Rooms/Corridor_Reality.jpeg",
  "./assets/Rooms/Entrance_Illusion.jpeg",
  "./assets/Rooms/Entrance_Reality.jpeg",
  "./assets/Rooms/Gym_Illusion.jpeg",
  "./assets/Rooms/Gym_Reality.jpeg",
  "./assets/Rooms/Kitchen_Illusion.jpeg",
  "./assets/Rooms/Kitchen_Reality.jpeg",
  "./assets/Rooms/Lab_Illusion.jpeg",
  "./assets/Rooms/Lab_Reality.jpeg",
  "./assets/Rooms/Library_Illusion.jpeg",
  "./assets/Rooms/Library_Reality.jpeg",
  "./assets/Rooms/Salon_Illusion.jpeg",
  "./assets/Rooms/Salon_Reality.jpeg",
  "./assets/Rooms/SecretBasement_Illusion.jpeg",
  "./assets/Rooms/SecretBasement_Reality.jpeg",
  "./assets/Rooms/Tutorial_Illusion.jpeg",
  "./assets/Rooms/Tutorial_Reality.jpeg",
  "./assets/Title/Cover_RoyaumeDesPierres.jpg",
  "./assets/Title/Logo_ManoirDeCnoc.png",
  "./assets/Title/Logo_RoyaumeDesPierres.png",
  "./assets/Title/Title_Manor_Illusion.jpg",
  "./assets/Title/Title_Manor_Prologue.jpg",
  "./assets/Title/Title_Manor_Reality.jpg"
];

function guessContentType(urlPath) {
  const lower = urlPath.toLowerCase();
  if (lower.endsWith(".mp3")) return "audio/mpeg";
  if (lower.endsWith(".png")) return "image/png";
  if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
  if (lower.endsWith(".webp")) return "image/webp";
  if (lower.endsWith(".json")) return "application/json";
  if (lower.endsWith(".html")) return "text/html; charset=utf-8";
  if (lower.endsWith(".js")) return "application/javascript; charset=utf-8";
  return "application/octet-stream";
}

async function precacheInBatches(cache, urls, batchSize) {
  for (let i = 0; i < urls.length; i += batchSize) {
    const batch = urls.slice(i, i + batchSize);
    await Promise.allSettled(
      batch.map(async url => {
        const hit = await cache.match(url);
        if (hit) return;
        const resp = await fetch(url);
        if (resp && resp.status === 200) {
          await cache.put(url, resp);
        }
      })
    );
  }
}

async function handleRangeRequest(request) {
  const rangeHeader = request.headers.get("range");
  if (!rangeHeader) return fetch(request);

  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request.url);
  if (!cached) {
    return fetch(request);
  }

  const buf = await cached.arrayBuffer();
  const total = buf.byteLength;
  const m = /bytes=(\d*)-(\d*)/i.exec(rangeHeader);
  if (!m) {
    return new Response(buf, {
      status: 200,
      headers: {
        "Content-Type": cached.headers.get("Content-Type") || guessContentType(request.url),
        "Accept-Ranges": "bytes",
        "Content-Length": String(total)
      }
    });
  }

  let start = m[1] === "" ? 0 : parseInt(m[1], 10);
  let end = m[2] === "" ? total - 1 : parseInt(m[2], 10);
  if (m[1] === "" && m[2] !== "") {
    start = Math.max(0, total - parseInt(m[2], 10));
    end = total - 1;
  }
  if (isNaN(start) || isNaN(end) || start >= total || start > end) {
    return new Response(null, {
      status: 416,
      headers: { "Content-Range": "bytes */" + total }
    });
  }
  end = Math.min(end, total - 1);
  const slice = buf.slice(start, end + 1);
  return new Response(slice, {
    status: 206,
    statusText: "Partial Content",
    headers: {
      "Content-Type": cached.headers.get("Content-Type") || guessContentType(request.url),
      "Content-Range": "bytes " + start + "-" + end + "/" + total,
      "Accept-Ranges": "bytes",
      "Content-Length": String(slice.byteLength)
    }
  });
}

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(SHELL_ASSETS);
    await precacheInBatches(cache, PRECACHE_ASSETS, 8);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) return;

  if (event.request.headers.has("range")) {
    event.respondWith(handleRangeRequest(event.request));
    return;
  }

  const isHtmlNav =
    event.request.mode === "navigate" ||
    url.pathname.endsWith("/index.html") ||
    url.pathname.endsWith("/");

  if (isHtmlNav) {
    event.respondWith(
      fetch(event.request).then(resp => {
        if (resp && resp.status === 200 && resp.type === "basic") {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return resp;
      }).catch(() => caches.match(event.request).then(c => c || caches.match("./index.html")))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(resp => {
        if (resp && resp.status === 200 && resp.type === "basic") {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return resp;
      }).catch(() => cached);
    })
  );
});