---
kind: page
site: AirbnbStayBrowser
revision: 29
status: approved
source_ref: my-docs/specs/plan.md; my-website/figma/Home.png; my-website/figma/ListingDetail.png
facts_complete: true
open_questions: 0
---

# Website assembly plan

```page-spec
{
  "title": "Airbnb Stay Browser",
  "locale": "en",
  "catalog": {
    "Search": {
      "codeHash": "3585ebc4d94cf7b76f9482c4572b3b841e078b7f97db9d48947d18b17240eb39",
      "cssHash": "5310513f302f1713ef92aef04c8ca68982d09bd07d96bf9a38725cf8ec05da77",
      "dependencyHash": "0778067baa81a2b6b636b15bcb6f7db028bd535a783ef1ededc6fbf5c9485e3a",
      "tokensHash": "ee53263df4f3b06789489acec49d436289becb7fec33590fa03cd557ca7325e8"
    },
    "Badge": {
      "codeHash": "bd4b1f60d93a1493a1e93452adce5d856eb57eb30a10759a5b7e71fc2bff6dd2",
      "cssHash": "0a37288200cbb51f69f1b15709d6a9dd9c010208494a2c701c87f682786837e4",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "ee53263df4f3b06789489acec49d436289becb7fec33590fa03cd557ca7325e8"
    },
    "StructuredList": {
      "codeHash": "11f2c03b1ebfec9adbc383fd2634e909762deff099dddeb8da5ca05d9ff2aae5",
      "cssHash": "3e37e77b59716514f16b4a9cfbc9c29765f7b29c31edb1e52e21c4ffac29ce4b",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "ee53263df4f3b06789489acec49d436289becb7fec33590fa03cd557ca7325e8"
    },
    "TextInput": {
      "codeHash": "ea7aa66f550dfb462c51c3a8bba93d44925e424fd360d5579c01af4550d4561d",
      "cssHash": "390cc18d732cd02b6ca7808d86443abf2c24fc98af785fbd95a03823aeab00b2",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "ee53263df4f3b06789489acec49d436289becb7fec33590fa03cd557ca7325e8"
    },
    "Button": {
      "codeHash": "caf40ac7546527945c1fed2eb69bbfe20561fb6814d8bb5fbb917cf55dedcd3b",
      "cssHash": "fb4dcc986c05de3b7daa1816a695f081ed333622497701358768b6a2a0fc5c72",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "a56608df88f97de72f674cfc748ddf5a139b30bfe906db1d4007b34eb716be5c"
    },
    "Card": {
      "codeHash": "073c59690104b05ee5a2c4f7f322f2219f17af7acc5d2bf415499fb7f9a473dd",
      "cssHash": "efc9f4405c2a48ed0c1225cb40c59eea884667b99eb2e5544a7b065f27fddea6",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "a56608df88f97de72f674cfc748ddf5a139b30bfe906db1d4007b34eb716be5c"
    },
    "IconButton": {
      "codeHash": "43556984c46290b99912e5fa19681db791538f3cb3a42b046072d1c498cf5468",
      "cssHash": "7797652eadda3900a41600f481af652e6c15133c7f854b79e91291bf6d5062c6",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "ee53263df4f3b06789489acec49d436289becb7fec33590fa03cd557ca7325e8"
    },
    "Text": {
      "codeHash": "9bcb89d2b58523a6839997a3ec93180daf433f934026b1aebbba3b01f2603be0",
      "cssHash": "c92931c94c05c69c3d6aab16b71da44cc99d93ce4980af5bf1db7e3a75e5666c",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "ee53263df4f3b06789489acec49d436289becb7fec33590fa03cd557ca7325e8"
    },
    "CategoryTabs": {
      "codeHash": "d5719437fe0c3e1a21e79e2ac0b21189f3f045e7fb637f78e11318f0d1628eb3",
      "cssHash": "11501218f025b4325579553616408951c3a772a1adac7203f139d8f62247ab03",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "a56608df88f97de72f674cfc748ddf5a139b30bfe906db1d4007b34eb716be5c"
    },
    "ReviewCard": {
      "codeHash": "4aceee6f0a8be36c84b473e2a4c1b8e9365f852aaf0915d6182a33cced23819d",
      "cssHash": "3604b6117e7e84bfa6f2147fcc4a15c2349a2ce67fef25d0dee8bc3c13034b9b",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "ee53263df4f3b06789489acec49d436289becb7fec33590fa03cd557ca7325e8"
    },
    "ReviewScale": {
      "codeHash": "aed624132bb93dfe4245f3ff2a396382d45a5be15836df042406235009d28c95",
      "cssHash": "7fed2573442b8a28c87a37debad8f72c9f2ff059b74bcaaff06797c2455daf82",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "a56608df88f97de72f674cfc748ddf5a139b30bfe906db1d4007b34eb716be5c"
    },
    "Callout": {
      "codeHash": "964494f2a2b5e8314efa1aba2f2d72985d9b52cc7f3bf142811ae43e43c776f8",
      "cssHash": "22bb4c09dd06f3303b78a7d69ca945991ad1523e169f0ab9b62ca05eed20087d",
      "dependencyHash": "4d5b602b40ed8c54e3b2396264ff3be0f4d285ed149a6c17767e41dd9d8d6b3c",
      "tokensHash": "ee53263df4f3b06789489acec49d436289becb7fec33590fa03cd557ca7325e8"
    },
    "Link": {
      "codeHash": "82986bba4a1b2703c3f27c16b5a00a320f62db33f28615e7ffe037ee90333dba",
      "cssHash": "741e0e38c9680d901fe4c759e6b8ba97ef5dc1436e5bd3573016a92876fdf600",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "a56608df88f97de72f674cfc748ddf5a139b30bfe906db1d4007b34eb716be5c"
    },
    "LinkButton": {
      "codeHash": "c89ae17374a5de5a53580c799476e80bffebb71ff828fd410c9ebdda00fa2bc8",
      "cssHash": "bc79b2c24b90de14f04330c0a1a19693d56ffd53bf206b97cadd256a196b485e",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "a56608df88f97de72f674cfc748ddf5a139b30bfe906db1d4007b34eb716be5c"
    },
    "Navigation": {
      "codeHash": "3e1e0eca7da1d27c4d52735d6ddb1c50f791cacd5744786b286bed9c3da4368a",
      "cssHash": "f20535c84ec61ea37323cae79f8b3741994f703549b767089a706836944c429e",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "ee53263df4f3b06789489acec49d436289becb7fec33590fa03cd557ca7325e8"
    }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "title": "Home",
      "evidence": "my-docs/specs/plan.md Home page sections; my-website/figma/Home.png",
      "responsive": "Desktop 1440px, 80px margins; tablet 2 columns; mobile 1 column, 24px margins",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "navigation",
              "component": "Navigation",
              "props": {},
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "where-to",
          "items": [
            {
              "id": "title",
              "component": "Text",
              "props": {
                "as": "h2"
              },
              "children": [
                "Where to?"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "category-tabs",
              "component": "CategoryTabs",
              "props": {
                "tabs": [
                  {
                    "id": "all",
                    "label": "All Stays",
                    "icon": null
                  },
                  {
                    "id": "hotel",
                    "label": "Hotel",
                    "icon": null
                  },
                  {
                    "id": "villas",
                    "label": "Villas",
                    "icon": null
                  },
                  {
                    "id": "services",
                    "label": "Services",
                    "icon": null
                  },
                  {
                    "id": "experiences",
                    "label": "Experiences",
                    "icon": null
                  }
                ]
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "search",
              "component": "Search",
              "props": {
                "label": "Where",
                "size": "lg"
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "hero",
          "items": [
            {
              "id": "title-1",
              "component": "Text",
              "props": {
                "as": "h1"
              },
              "children": [
                "Plan your kind of trip"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "subtitle",
              "component": "Text",
              "props": {},
              "children": [
                "Custom stays for every kind of traveler"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "cta",
              "component": "Button",
              "props": {
                "variant": "primary",
                "size": "l",
                "hasIcon": false,
                "loading": false,
                "type": "button"
              },
              "children": [
                "Start a trip with AI"
              ],
              "states": [
                "default",
                "hover",
                "active",
                "focus"
              ]
            }
          ]
        },
        {
          "id": "guide-cards",
          "items": [
            {
              "id": "card-1",
              "component": "Card",
              "props": {
                "variant": "content",
                "title": "Where the best Paris hosts stay"
              },
              "children": [
                {
                  "component": "LinkButton",
                  "props": {
                    "icon": "grid"
                  },
                  "children": [
                    "Read now"
                  ],
                  "states": [
                    "default",
                    "hover",
                    "active",
                    "focus"
                  ],
                  "id": "card-1-0-child-0"
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "card-2",
              "component": "Card",
              "props": {
                "variant": "content",
                "title": "Inside Kyoto's quiet cedar machiyas"
              },
              "children": [
                {
                  "component": "LinkButton",
                  "props": {
                    "icon": "grid"
                  },
                  "children": [
                    "Read now"
                  ],
                  "states": [
                    "default",
                    "hover",
                    "active",
                    "focus"
                  ],
                  "id": "card-2-0-child-1"
                }
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "explore-stays",
          "items": [
            {
              "id": "title-2",
              "component": "Text",
              "props": {
                "as": "h2"
              },
              "children": [
                "Explore the world's most stunning stays"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "card-world",
              "component": "Card",
              "props": {
                "variant": "content",
                "title": "World"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "card-europe",
              "component": "Card",
              "props": {
                "variant": "content",
                "title": "Europe"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "card-asia",
              "component": "Card",
              "props": {
                "variant": "content",
                "title": "Asia"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "card-americas",
              "component": "Card",
              "props": {
                "variant": "content",
                "title": "Americas"
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "recently-viewed",
          "items": [
            {
              "id": "title-3",
              "component": "Text",
              "props": {
                "as": "h2"
              },
              "children": [
                "Recently viewed"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "card-kyoto",
              "component": "Card",
              "props": {
                "variant": "listing",
                "title": "Kyoto Cedar Villa",
                "location": "Higashiyama, Kyoto",
                "rating": "4.94",
                "price": "$240 night"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "card-cotswolds",
              "component": "Card",
              "props": {
                "variant": "listing",
                "title": "Cotswolds Stone Cottage",
                "location": "Bibury, UK",
                "rating": "4.88",
                "price": "$195 night",
                "image": "cotswolds-stone-cottage"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "card-nordic",
              "component": "Card",
              "props": {
                "variant": "listing",
                "title": "Nordic Glass Cabin",
                "location": "Selfoss, Iceland",
                "rating": "4.93",
                "price": "$290 night"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "card-victoria",
              "component": "Card",
              "props": {
                "variant": "listing",
                "title": "Victoria Peak Suite",
                "location": "Mid-Levels, Hong Kong",
                "rating": "4.95",
                "price": "$340 night"
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "ways-to-experience",
          "items": [
            {
              "id": "title-4",
              "component": "Text",
              "props": {
                "as": "h2"
              },
              "children": [
                "Ways to experience Kyoto & beyond"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "card-hinoki",
              "component": "Card",
              "props": {
                "variant": "listing",
                "title": "Hinoki Cedar Bath Stay",
                "rating": "4.94",
                "price": "$289",
                "originalPrice": "$240 per night"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "card-moss",
              "component": "Card",
              "props": {
                "variant": "listing",
                "title": "Moss Garden Walk",
                "rating": "4.91",
                "price": "$200",
                "originalPrice": "$125 per guest"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "card-ubud",
              "component": "Card",
              "props": {
                "variant": "listing",
                "title": "Ubud Bamboo Retreat",
                "rating": "4.88",
                "price": "$499",
                "originalPrice": "$360 per night"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "card-bigsur",
              "component": "Card",
              "props": {
                "variant": "listing",
                "title": "Big Sur Forest Cabin",
                "rating": "4.89",
                "price": "$450",
                "originalPrice": "$310 per night"
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "partnership-banner",
          "items": [
            {
              "id": "callout",
              "component": "Callout",
              "props": {
                "variant": "property-highlight",
                "title": "Beyond summer: 12 autumn coastal cottages"
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "editorial-guide",
          "items": [
            {
              "id": "card",
              "component": "Card",
              "props": {
                "variant": "content",
                "title": "7 perfect days in Florence"
              },
              "children": [
                {
                  "component": "LinkButton",
                  "props": {
                    "icon": "grid"
                  },
                  "children": [
                    "Read now"
                  ],
                  "states": [
                    "default",
                    "hover",
                    "active",
                    "focus"
                  ],
                  "id": "card-0-child-3"
                }
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "more-to-explore",
          "items": [
            {
              "id": "title-5",
              "component": "Text",
              "props": {
                "as": "h2"
              },
              "children": [
                "More to explore"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "card-1-1",
              "component": "Card",
              "props": {
                "variant": "content",
                "title": "Architectural ryokans"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "card-2-1",
              "component": "Card",
              "props": {
                "variant": "content",
                "title": "Family-friendly countryside homes"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "card-3",
              "component": "Card",
              "props": {
                "variant": "content",
                "title": "Nordic glass cabins guide"
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "dream-trip",
          "items": [
            {
              "id": "title-6",
              "component": "Text",
              "props": {
                "as": "h2"
              },
              "children": [
                "Dream Your Next Trip"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "card-nusadua",
              "component": "Card",
              "props": {
                "variant": "content",
                "title": "Nusa Dua, Bali"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "card-kyoto-1",
              "component": "Card",
              "props": {
                "variant": "content",
                "title": "Kyoto, Japan"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "card-paris",
              "component": "Card",
              "props": {
                "variant": "content",
                "title": "Paris, France"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "card-positano",
              "component": "Card",
              "props": {
                "variant": "content",
                "title": "Positano, Italy"
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer",
          "items": [
            {
              "id": "footer-content",
              "component": "Text",
              "props": {},
              "children": [
                "Support",
                "Hosting",
                "Explore",
                "Airbnb",
                "© 2026 Airbnb, Inc. · Privacy · Terms · Sitemap"
              ],
              "states": [
                "default"
              ]
            }
          ]
        }
      ],
      "media": [],
      "layout": {
        "root": {},
        "header": {
          "padding": "0 calc(var(--spacing) * 20)"
        },
        "where-to": {
          "padding": "0 calc(var(--spacing) * 20)"
        },
        "hero": {
          "padding": "0 calc(var(--spacing) * 20)"
        },
        "guide-cards": {
          "padding": "0 calc(var(--spacing) * 20)",
          "display": "grid",
          "grid-template-columns": "repeat(2, 1fr)",
          "gap": "calc(var(--spacing) * 4)"
        },
        "explore-stays": {
          "padding": "0 calc(var(--spacing) * 20)",
          "display": "grid",
          "grid-template-columns": "repeat(4, 1fr)",
          "gap": "calc(var(--spacing) * 4)"
        },
        "recently-viewed": {
          "padding": "0 calc(var(--spacing) * 20)",
          "display": "grid",
          "grid-template-columns": "repeat(4, 1fr)",
          "gap": "calc(var(--spacing) * 4)"
        },
        "ways-to-experience": {
          "padding": "0 calc(var(--spacing) * 20)",
          "display": "grid",
          "grid-template-columns": "repeat(4, 1fr)",
          "gap": "calc(var(--spacing) * 4)"
        },
        "partnership-banner": {
          "padding": "0 calc(var(--spacing) * 20)"
        },
        "editorial-guide": {
          "padding": "0 calc(var(--spacing) * 20)"
        },
        "more-to-explore": {
          "padding": "0 calc(var(--spacing) * 20)",
          "display": "grid",
          "grid-template-columns": "repeat(3, 1fr)",
          "gap": "calc(var(--spacing) * 4)"
        },
        "dream-trip": {
          "padding": "0 calc(var(--spacing) * 20)",
          "display": "grid",
          "grid-template-columns": "repeat(4, 1fr)",
          "gap": "calc(var(--spacing) * 4)"
        },
        "footer": {
          "padding": "calc(var(--spacing) * 16) calc(var(--spacing) * 20)",
          "display": "grid",
          "grid-template-columns": "repeat(4, 1fr)",
          "gap": "calc(var(--spacing) * 4)"
        }
      }
    },
    {
      "name": "ListingDetail",
      "path": "/listing",
      "title": "Listing Detail",
      "evidence": "my-docs/specs/plan.md ListingDetail page sections; my-website/figma/ListingDetail.png",
      "responsive": "Desktop 1440px only, 80px margins, left column 680px, right column 340px",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "navigation",
              "component": "Navigation",
              "props": {},
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "photos",
          "items": [
            {
              "id": "photo-gallery",
              "component": "Card",
              "props": {
                "variant": "content"
              },
              "children": [
                "1 big picture left, 4 smaller right",
                "Show all photos button"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "title-section",
          "items": [
            {
              "id": "title",
              "component": "Text",
              "props": {
                "as": "h1"
              },
              "children": [
                "Secluded Cabin with Mountain Views"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "rating",
              "component": "Text",
              "props": {},
              "children": [
                "4.9 · 142 reviews"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "location",
              "component": "Text",
              "props": {},
              "children": [
                "Cascade Ridge, Oregon, United States"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "share",
              "component": "IconButton",
              "props": {
                "icon": "arrowRight",
                "label": "Share",
                "variant": "secondary",
                "size": "l",
                "favourited": false
              },
              "states": [
                "default",
                "hover",
                "active",
                "focus"
              ]
            },
            {
              "id": "save",
              "component": "IconButton",
              "props": {
                "icon": "heart",
                "label": "Save",
                "variant": "secondary",
                "size": "l",
                "favourited": false
              },
              "states": [
                "default",
                "hover",
                "active",
                "focus"
              ]
            }
          ]
        },
        {
          "id": "host",
          "items": [
            {
              "id": "host-name",
              "component": "Text",
              "props": {},
              "children": [
                "Hosted by Claire Vance"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "superhost-badge",
              "component": "Badge",
              "props": {
                "tone": "info"
              },
              "children": [
                "Superhost"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "host-details",
              "component": "Text",
              "props": {},
              "children": [
                "4 guests · 2 bedrooms · 2 beds · 2 baths · 7 years hosting"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "about-space",
          "items": [
            {
              "id": "title-1",
              "component": "Text",
              "props": {
                "as": "h2"
              },
              "children": [
                "About this space"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "paragraph-1",
              "component": "Text",
              "props": {},
              "children": [
                "Perched on three private acres of ponderosa pine, this architectural timber cabin offers uninterrupted panoramic views of the Cascade Range. Floor-to-ceiling low-iron glass brings the shifting alpine light indoors while keeping the living space warm beside a wood-burning stone hearth."
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "paragraph-2",
              "component": "Text",
              "props": {},
              "children": [
                "Spend mornings brewing pour-over coffee on the wraparound cedar deck, hike directly onto ridge trails from the property, and unwind under the stars in the private cedar soaking tub. High-speed Starlink wifi and a quiet oak desk support remote workdays effortlessly."
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "amenities",
          "items": [
            {
              "id": "title-2",
              "component": "Text",
              "props": {
                "as": "h2"
              },
              "children": [
                "What this place offers"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "amenities-list",
              "component": "StructuredList",
              "props": {
                "rows": [
                  {
                    "id": "wifi",
                    "cells": [
                      "Fast wifi (250 Mbps)"
                    ]
                  },
                  {
                    "id": "parking",
                    "cells": [
                      "Free parking on premises"
                    ]
                  },
                  {
                    "id": "hottub",
                    "cells": [
                      "Private outdoor hot tub"
                    ]
                  },
                  {
                    "id": "kitchen",
                    "cells": [
                      "Fully equipped walnut kitchen"
                    ]
                  },
                  {
                    "id": "workspace",
                    "cells": [
                      "Dedicated workspace"
                    ]
                  },
                  {
                    "id": "ac",
                    "cells": [
                      "Air conditioning & heating"
                    ]
                  },
                  {
                    "id": "fireplace",
                    "cells": [
                      "Indoor wood-burning fireplace"
                    ]
                  },
                  {
                    "id": "view",
                    "cells": [
                      "Panoramic mountain view"
                    ]
                  }
                ]
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "reviews",
          "items": [
            {
              "id": "rating-1",
              "component": "Text",
              "props": {
                "as": "h2"
              },
              "children": [
                "4.9"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "rating-scale",
              "component": "ReviewScale",
              "props": {
                "items": [
                  {
                    "category": "Cleanliness",
                    "score": 4.9
                  },
                  {
                    "category": "Accuracy",
                    "score": 4.8
                  },
                  {
                    "category": "Check-in",
                    "score": 5
                  },
                  {
                    "category": "Location",
                    "score": 4.9
                  }
                ]
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "review-marcus",
              "component": "ReviewCard",
              "props": {
                "name": "Marcus Chen",
                "date": "October 2026",
                "rating": 5,
                "reviewText": "Waking up above the mist with views of the ridge was unforgettable. The kitchen and cedar hot tub were spotless."
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "review-elena",
              "component": "ReviewCard",
              "props": {
                "name": "Elena Rostova",
                "date": "September 2026",
                "rating": 5,
                "reviewText": "Fast wifi made working remotely a breeze, and Claire's trail recommendations led us to the quietest alpine lake."
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "review-hannah",
              "component": "ReviewCard",
              "props": {
                "name": "Hannah Lin",
                "date": "August 2026",
                "rating": 5,
                "reviewText": "Every architectural detail feels intentional."
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "review-david",
              "component": "ReviewCard",
              "props": {
                "name": "David Park",
                "date": "July 2026",
                "rating": 5,
                "reviewText": "Self check-in was effortless."
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "reservation-card",
          "items": [
            {
              "id": "price",
              "component": "Text",
              "props": {},
              "children": [
                "$500",
                "$440 night"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "rating-2",
              "component": "Text",
              "props": {},
              "children": [
                "4.99 · 337 reviews"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "checkin",
              "component": "TextInput",
              "props": {
                "label": "CHECK-IN",
                "size": "sm"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "checkout",
              "component": "TextInput",
              "props": {
                "label": "CHECKOUT",
                "size": "sm"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "guests",
              "component": "TextInput",
              "props": {
                "label": "GUESTS",
                "size": "sm"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "reserve",
              "component": "Button",
              "props": {
                "variant": "primary",
                "size": "l",
                "hasIcon": false,
                "loading": false,
                "type": "button"
              },
              "children": [
                "Reserve"
              ],
              "states": [
                "default",
                "hover",
                "active",
                "focus"
              ]
            },
            {
              "id": "no-charge",
              "component": "Text",
              "props": {},
              "children": [
                "You won't be charged yet"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "total",
              "component": "Text",
              "props": {},
              "children": [
                "Total before taxes $2,400"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "more-explore",
          "items": [
            {
              "id": "title-3",
              "component": "Text",
              "props": {
                "as": "h2"
              },
              "children": [
                "More to explore"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "card-1",
              "component": "Card",
              "props": {
                "variant": "content",
                "title": "Architectural ryokans"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "card-2",
              "component": "Card",
              "props": {
                "variant": "content",
                "title": "Family-friendly countryside homes"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "card-3",
              "component": "Card",
              "props": {
                "variant": "content",
                "title": "Nordic glass cabins guide"
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer",
          "items": [
            {
              "id": "footer-content",
              "component": "Text",
              "props": {},
              "children": [
                "Support",
                "Hosting",
                "Explore",
                "Airbnb",
                "© 2026 Airbnb, Inc. · Privacy · Terms · Sitemap"
              ],
              "states": [
                "default"
              ]
            }
          ]
        }
      ],
      "media": []
    }
  ]
}
```

| Topic | Sourced facts and evidence | AI interpretation | Student decision/correction |
|---|---|---|---|
| Complete screens, sections, copy, data and optional matching images | my-docs/specs/plan.md, my-website/figma/Home.png, my-website/figma/ListingDetail.png | All sections, copy, and layout from plan.md. One image (cotswolds-stone-cottage) exists in my-assets/images. | CONFIRMED |
| Parts, public props, eligible scope and versions | pnpm ds:catalog output | All 14 parts are now approved_scope: Search, Badge, StructuredList, TextInput, Button, Card, IconButton, Text, CategoryTabs, ReviewCard, ReviewScale, Callout, LinkButton, Navigation. Footer uses Text component, photo gallery uses Card component. | CONFIRMED |
| Routes, events, and real/demo outcomes | my-docs/specs/spec.md | Two pages: Home (/) and ListingDetail (/listing). All actions are demo. Search filters cards, category tabs select, heart toggles, reserve shows demo message. | CONFIRMED |
| Layout tokens, viewports and responsive behavior | my-docs/specs/plan.md design rules | Home: 1120px max, 80px margins desktop, 24px mobile, 4 cards desktop / 2 tablet / 1 mobile. ListingDetail: 1440px desktop only, 680px + 340px columns. | CONFIRMED |

| Question ID | Decision needed, choices and impact | Student answer | Status |
|---|---|---|---|
| Q-01 | 9 parts need review before use (Button, Card, IconButton, Text, CategoryTabs, ReviewCard, ReviewScale, Callout, LinkButton). Navigation is not in catalog. Footer and photo gallery need custom parts. | Student reviewed all parts. Footer uses Text, photo gallery uses Card. | resolved |
| Q-02 | Navigation part is not in the catalog. Options: build from Figma, use a different part, or skip header navigation. | Added Navigation export alias, reviewed and approved. | resolved |
