# Homebrew dependencies

Arrows point from a package to its direct dependencies. Highlighted packages were installed on request.

```mermaid
flowchart LR
  classDef requested fill:#d4edda,stroke:#28a745
  n_1password["1password"]:::requested
  n_actionlint["actionlint"]:::requested
  n_anomalyco_tap_opencode_v2["anomalyco/tap/opencode-v2"]:::requested
  n_azure_cli["azure-cli"]:::requested
  n_brotli["brotli"]
  n_bruno["bruno"]:::requested
  n_ca_certificates["ca-certificates"]
  n_cairo["cairo"]
  n_claude["claude"]:::requested
  n_claude_code["claude-code"]:::requested
  n_clockify["clockify"]:::requested
  n_coreutils["coreutils"]:::requested
  n_dav1d["dav1d"]
  n_ffmpeg["ffmpeg"]:::requested
  n_firefox["firefox"]:::requested
  n_fontconfig["fontconfig"]
  n_freetype["freetype"]
  n_gcloud_cli["gcloud-cli"]:::requested
  n_gettext["gettext"]
  n_gh["gh"]:::requested
  n_giflib["giflib"]
  n_gifsicle["gifsicle"]:::requested
  n_git_filter_repo["git-filter-repo"]:::requested
  n_glab["glab"]:::requested
  n_glib["glib"]
  n_gmp["gmp"]
  n_gnupg["gnupg"]
  n_gnutls["gnutls"]
  n_go["go"]
  n_google_chrome["google-chrome"]:::requested
  n_gpgme["gpgme"]
  n_gpgmepp["gpgmepp"]
  n_graphite2["graphite2"]
  n_harfbuzz["harfbuzz"]
  n_hashicorp_tap_vault["hashicorp/tap/vault"]:::requested
  n_helm["helm"]:::requested
  n_icu4c_79["icu4c@79"]
  n_jdk_mission_control["jdk-mission-control"]:::requested
  n_jemalloc["jemalloc"]
  n_jenv["jenv"]:::requested
  n_jetbrains_toolbox["jetbrains-toolbox"]:::requested
  n_jpeg_turbo["jpeg-turbo"]
  n_json_c["json-c"]
  n_k9s["k9s"]:::requested
  n_ktlint["ktlint"]:::requested
  n_kubectx["kubectx"]:::requested
  n_kubernetes_cli["kubernetes-cli"]:::requested
  n_lame["lame"]
  n_libassuan["libassuan"]
  n_libevent["libevent"]
  n_libgcrypt["libgcrypt"]
  n_libgpg_error["libgpg-error"]
  n_libidn2["libidn2"]
  n_libksba["libksba"]
  n_libpng["libpng"]
  n_libtasn1["libtasn1"]
  n_libtiff["libtiff"]
  n_libunistring["libunistring"]
  n_libusb["libusb"]
  n_libvmaf["libvmaf"]
  n_libvpx["libvpx"]
  n_libx11["libx11"]
  n_libxau["libxau"]
  n_libxcb["libxcb"]
  n_libxdmcp["libxdmcp"]
  n_libxext["libxext"]
  n_libxrender["libxrender"]
  n_little_cms2["little-cms2"]
  n_logi_options_["logi-options+"]:::requested
  n_lz4["lz4"]
  n_lzo["lzo"]
  n_maccy["maccy"]:::requested
  n_microsoft_outlook["microsoft-outlook"]:::requested
  n_microsoft_teams["microsoft-teams"]:::requested
  n_miragon_tap_miragon_bpmn_modeler["miragon/tap/miragon-bpmn-modeler"]:::requested
  n_miragon_tap_pulse_cli["miragon/tap/pulse-cli"]:::requested
  n_mpdecimal["mpdecimal"]
  n_mpg123["mpg123"]
  n_ncurses["ncurses"]
  n_nettle["nettle"]
  n_notion["notion"]:::requested
  n_notion_calendar["notion-calendar"]:::requested
  n_notion_cli["notion-cli"]:::requested
  n_npth["npth"]
  n_nspr["nspr"]
  n_nss["nss"]
  n_ollama_app["ollama-app"]:::requested
  n_onedrive["onedrive"]:::requested
  n_openjdk["openjdk"]
  n_openjpeg["openjpeg"]
  n_openssl_3["openssl@3"]
  n_openssl_4["openssl@4"]
  n_opus["opus"]
  n_oven_sh_bun_bun["oven-sh/bun/bun"]:::requested
  n_p11_kit["p11-kit"]
  n_pcre2["pcre2"]
  n_pinentry["pinentry"]
  n_pixman["pixman"]
  n_pocket_casts["pocket-casts"]:::requested
  n_podman_desktop["podman-desktop"]:::requested
  n_poppler["poppler"]:::requested
  n_python_3_13["python@3.13"]:::requested
  n_python_3_14["python@3.14"]
  n_readline["readline"]
  n_rectangle["rectangle"]:::requested
  n_resvg["resvg"]:::requested
  n_ripgrep["ripgrep"]
  n_sdl2_compat["sdl2-compat"]
  n_sdl3["sdl3"]
  n_shellcheck["shellcheck"]
  n_sonarqube_cli["sonarqube-cli"]:::requested
  n_spotify["spotify"]:::requested
  n_sqlite["sqlite"]
  n_stablyai_orca_orca["stablyai/orca/orca"]:::requested
  n_svt_av1["svt-av1"]
  n_temurin_21["temurin@21"]:::requested
  n_temurin_25["temurin@25"]:::requested
  n_tmux["tmux"]:::requested
  n_utf8proc["utf8proc"]
  n_uv["uv"]:::requested
  n_visual_studio_code["visual-studio-code"]:::requested
  n_vivaldi["vivaldi"]:::requested
  n_volta["volta"]:::requested
  n_warp["warp"]:::requested
  n_webp["webp"]
  n_whatsapp["whatsapp"]:::requested
  n_worktrunk["worktrunk"]:::requested
  n_x264["x264"]
  n_x265["x265"]
  n_xorgproto["xorgproto"]
  n_xz["xz"]
  n_yq["yq"]:::requested
  n_zstd["zstd"]
  n_actionlint --> n_shellcheck
  n_anomalyco_tap_opencode_v2 --> n_ripgrep
  n_azure_cli --> n_python_3_14
  n_cairo --> n_fontconfig
  n_cairo --> n_freetype
  n_cairo --> n_gettext
  n_cairo --> n_glib
  n_cairo --> n_libpng
  n_cairo --> n_libx11
  n_cairo --> n_libxcb
  n_cairo --> n_libxext
  n_cairo --> n_libxrender
  n_cairo --> n_lzo
  n_cairo --> n_pixman
  n_coreutils --> n_gmp
  n_coreutils --> n_openssl_4
  n_ffmpeg --> n_dav1d
  n_ffmpeg --> n_lame
  n_ffmpeg --> n_libvmaf
  n_ffmpeg --> n_libvpx
  n_ffmpeg --> n_openssl_4
  n_ffmpeg --> n_opus
  n_ffmpeg --> n_sdl2_compat
  n_ffmpeg --> n_svt_av1
  n_ffmpeg --> n_x264
  n_ffmpeg --> n_x265
  n_ffmpeg --> n_xz
  n_fontconfig --> n_freetype
  n_fontconfig --> n_gettext
  n_freetype --> n_brotli
  n_freetype --> n_libpng
  n_gcloud_cli --> n_python_3_14
  n_gettext --> n_json_c
  n_gettext --> n_libunistring
  n_glib --> n_gettext
  n_glib --> n_pcre2
  n_gnupg --> n_gettext
  n_gnupg --> n_gnutls
  n_gnupg --> n_libassuan
  n_gnupg --> n_libgcrypt
  n_gnupg --> n_libgpg_error
  n_gnupg --> n_libksba
  n_gnupg --> n_libusb
  n_gnupg --> n_npth
  n_gnupg --> n_pinentry
  n_gnupg --> n_readline
  n_gnutls --> n_ca_certificates
  n_gnutls --> n_gettext
  n_gnutls --> n_gmp
  n_gnutls --> n_libidn2
  n_gnutls --> n_libtasn1
  n_gnutls --> n_libunistring
  n_gnutls --> n_nettle
  n_gnutls --> n_p11_kit
  n_gpgme --> n_gnupg
  n_gpgme --> n_libassuan
  n_gpgme --> n_libgpg_error
  n_gpgmepp --> n_gpgme
  n_harfbuzz --> n_cairo
  n_harfbuzz --> n_freetype
  n_harfbuzz --> n_glib
  n_harfbuzz --> n_graphite2
  n_harfbuzz --> n_icu4c_79
  n_harfbuzz --> n_libpng
  n_ktlint --> n_openjdk
  n_lame --> n_mpg123
  n_libassuan --> n_libgpg_error
  n_libevent --> n_openssl_4
  n_libgcrypt --> n_libgpg_error
  n_libgpg_error --> n_gettext
  n_libidn2 --> n_gettext
  n_libidn2 --> n_libunistring
  n_libksba --> n_libgpg_error
  n_libtiff --> n_jpeg_turbo
  n_libtiff --> n_webp
  n_libtiff --> n_xz
  n_libtiff --> n_zstd
  n_libx11 --> n_libxcb
  n_libx11 --> n_xorgproto
  n_libxau --> n_xorgproto
  n_libxcb --> n_libxau
  n_libxcb --> n_libxdmcp
  n_libxdmcp --> n_xorgproto
  n_libxext --> n_libx11
  n_libxext --> n_xorgproto
  n_libxrender --> n_libx11
  n_libxrender --> n_xorgproto
  n_little_cms2 --> n_jpeg_turbo
  n_little_cms2 --> n_libtiff
  n_nettle --> n_gmp
  n_nss --> n_nspr
  n_openjdk --> n_freetype
  n_openjdk --> n_giflib
  n_openjdk --> n_harfbuzz
  n_openjdk --> n_jpeg_turbo
  n_openjdk --> n_libpng
  n_openjdk --> n_little_cms2
  n_openjpeg --> n_libpng
  n_openjpeg --> n_libtiff
  n_openjpeg --> n_little_cms2
  n_openssl_3 --> n_ca_certificates
  n_openssl_4 --> n_ca_certificates
  n_p11_kit --> n_ca_certificates
  n_p11_kit --> n_libtasn1
  n_pinentry --> n_libassuan
  n_pinentry --> n_libgpg_error
  n_poppler --> n_brotli
  n_poppler --> n_cairo
  n_poppler --> n_fontconfig
  n_poppler --> n_freetype
  n_poppler --> n_gettext
  n_poppler --> n_glib
  n_poppler --> n_gpgme
  n_poppler --> n_gpgmepp
  n_poppler --> n_harfbuzz
  n_poppler --> n_jpeg_turbo
  n_poppler --> n_libpng
  n_poppler --> n_libtiff
  n_poppler --> n_little_cms2
  n_poppler --> n_nspr
  n_poppler --> n_nss
  n_poppler --> n_openjpeg
  n_python_3_13 --> n_mpdecimal
  n_python_3_13 --> n_openssl_3
  n_python_3_13 --> n_sqlite
  n_python_3_13 --> n_xz
  n_python_3_14 --> n_ca_certificates
  n_python_3_14 --> n_mpdecimal
  n_python_3_14 --> n_openssl_4
  n_python_3_14 --> n_sqlite
  n_python_3_14 --> n_xz
  n_python_3_14 --> n_zstd
  n_ripgrep --> n_pcre2
  n_sdl2_compat --> n_sdl3
  n_shellcheck --> n_gmp
  n_sqlite --> n_readline
  n_tmux --> n_jemalloc
  n_tmux --> n_libevent
  n_tmux --> n_ncurses
  n_tmux --> n_utf8proc
  n_webp --> n_giflib
  n_webp --> n_jpeg_turbo
  n_webp --> n_libpng
  n_zstd --> n_lz4
  n_zstd --> n_xz
```
