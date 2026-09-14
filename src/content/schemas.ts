import { z } from 'zod';
export const schemas = {
  home: z.object({
    "hero": z.object({
      "headline": z.string(),
      "headlineLine2": z.string(),
      "subhead": z.string(),
      "searchPlaceholder": z.string(),
      "badges": z.array(z.object({
        "id": z.string(),
        "text": z.string()
      }))
    }),
    "categories": z.object({
      "sectionTitle": z.string(),
      "items": z.array(z.object({
        "id": z.string(),
        "name": z.string(),
        "href": z.string(),
        "size": z.string(),
        "image": z.string()
      }))
    }),
    "editorsPicks": z.object({
      "sectionTitle": z.string(),
      "featured": z.object({
        "category": z.string(),
        "headline": z.string(),
        "description": z.string(),
        "rating": z.number(),
        "reviewCount": z.number(),
        "href": z.string(),
        "image": z.string()
      }),
      "picks": z.array(z.object({
        "id": z.string(),
        "category": z.string(),
        "headline": z.string(),
        "rating": z.number(),
        "reviewCount": z.number(),
        "href": z.string(),
        "image": z.string()
      }))
    }),
    "buyingGuides": z.object({
      "sectionTitle": z.string(),
      "guides": z.array(z.object({
        "id": z.string(),
        "title": z.string(),
        "category": z.string(),
        "productCount": z.number(),
        "href": z.string()
      }))
    }),
    "trust": z.object({
      "sectionTitle": z.string(),
      "pillars": z.array(z.object({
        "id": z.string(),
        "numeral": z.string(),
        "title": z.string(),
        "description": z.string()
      }))
    }),
    "newsletter": z.object({
      "headline": z.string(),
      "subtext": z.string(),
      "placeholder": z.string(),
      "buttonText": z.string()
    })
  }),
  categories: z.array(z.object({
    "id": z.string(),
    "slug": z.string(),
    "name": z.string(),
    "tagline": z.string(),
    "description": z.string(),
    "image": z.string(),
    "products": z.array(z.object({
      "id": z.string(),
      "name": z.string(),
      "rating": z.number(),
      "reviewCount": z.number(),
      "price": z.string(),
      "verdict": z.string(),
      "description": z.string().optional().default(""),
      "href": z.string(),
      "ctaLabel": z.string().optional(),
      "image": z.string()
    }))
  })),
  reviews: z.array(z.object({
    "id": z.string(),
    "slug": z.string(),
    "categorySlug": z.string(),
    "categoryName": z.string(),
    "name": z.string(),
    "tagline": z.string(),
    "verdict": z.string(),
    "rating": z.number(),
    "reviewCount": z.number(),
    "price": z.string(),
    "buyUrl": z.string(),
    "heroImage": z.string(),
    "updatedDate": z.string(),
    "summary": z.string(),
    "pros": z.array(z.object({
      "id": z.string(),
      "text": z.string()
    })),
    "cons": z.array(z.object({
      "id": z.string(),
      "text": z.string()
    })),
    "specs": z.array(z.object({
      "id": z.string(),
      "label": z.string(),
      "value": z.string()
    })),
    "scores": z.array(z.object({
      "id": z.string(),
      "label": z.string(),
      "score": z.number()
    }))
  })),
  about: z.object({
    "hero": z.object({
      "eyebrow": z.string(),
      "headline": z.string(),
      "subheadline": z.string()
    }),
    "mission": z.object({
      "heading": z.string(),
      "body": z.array(z.object({
        "id": z.string(),
        "text": z.string()
      }))
    }),
    "process": z.object({
      "heading": z.string(),
      "steps": z.array(z.object({
        "id": z.string(),
        "number": z.string(),
        "title": z.string(),
        "description": z.string()
      }))
    }),
    "standards": z.object({
      "heading": z.string(),
      "items": z.array(z.object({
        "id": z.string(),
        "title": z.string(),
        "description": z.string()
      }))
    }),
    "editorial": z.object({
      "heading": z.string(),
      "intro": z.string(),
      "principles": z.array(z.object({
        "id": z.string(),
        "title": z.string(),
        "description": z.string()
      })),
      "closingHeading": z.string(),
      "closingBody": z.string()
    }),
    "stats": z.array(z.object({
      "id": z.string(),
      "value": z.string(),
      "label": z.string()
    })),
    "cta": z.object({
      "heading": z.string(),
      "body": z.string(),
      "buttonLabel": z.string(),
      "buttonHref": z.string()
    })
  }),
  guides: z.array(z.object({
    "id": z.string(),
    "slug": z.string(),
    "categorySlug": z.string(),
    "categoryName": z.string(),
    "title": z.string(),
    "subtitle": z.string(),
    "heroImage": z.string(),
    "updatedDate": z.string(),
    "readTime": z.string(),
    "intro": z.string(),
    "picks": z.array(z.object({
      "id": z.string(),
      "rank": z.number(),
      "verdict": z.string(),
      "name": z.string(),
      "price": z.string(),
      "rating": z.number(),
      "summary": z.string(),
      "href": z.string(),
      "image": z.string()
    })),
    "comparisonRows": z.array(z.object({
      "id": z.string(),
      "feature": z.string(),
      "values": z.array(z.string())
    }))
  })),
  fashion: z.object({
    "hero": z.object({
      "eyebrow": z.string(),
      "headline": z.string(),
      "subheadline": z.string(),
      "image": z.string()
    }),
    "stats": z.array(z.object({
      "id": z.string(),
      "value": z.string(),
      "label": z.string()
    })),
    "collections": z.array(z.object({
      "id": z.string(),
      "title": z.string(),
      "description": z.string(),
      "image": z.string(),
      "href": z.string(),
      "tag": z.string()
    })),
    "categories": z.array(z.object({
      "id": z.string(),
      "name": z.string(),
      "icon": z.string(),
      "href": z.string(),
      "count": z.string()
    })),
    "featuredProducts": z.array(z.object({
      "id": z.string(),
      "name": z.string(),
      "brand": z.string(),
      "brandType": z.string(),
      "category": z.string(),
      "rating": z.number(),
      "reviewCount": z.number(),
      "price": z.string(),
      "verdict": z.string(),
      "description": z.string(),
      "href": z.string(),
      "image": z.string()
    })),
    "trending": z.array(z.object({
      "id": z.string(),
      "title": z.string(),
      "description": z.string(),
      "image": z.string(),
      "tag": z.string(),
      "href": z.string()
    })),
    "blackOwnedBrands": z.array(z.object({
      "id": z.string(),
      "name": z.string(),
      "founder": z.string(),
      "specialty": z.string(),
      "priceRange": z.string(),
      "description": z.string(),
      "href": z.string()
    })),
    "affordablePicks": z.array(z.object({
      "id": z.string(),
      "name": z.string(),
      "brand": z.string(),
      "category": z.string(),
      "rating": z.number(),
      "reviewCount": z.number(),
      "price": z.string(),
      "verdict": z.string(),
      "href": z.string(),
      "image": z.string()
    })),
    "handbags": z.object({
      "sectionTitle": z.string(),
      "sectionSubtitle": z.string(),
      "buyingGuide": z.object({
        "title": z.string(),
        "description": z.string(),
        "href": z.string(),
        "cta": z.string()
      }),
      "seasonalCallout": z.object({
        "label": z.string(),
        "headline": z.string(),
        "body": z.string(),
        "href": z.string()
      }),
      "budgetTiers": z.array(z.object({
        "id": z.string(),
        "label": z.string(),
        "description": z.string(),
        "href": z.string()
      })),
      "products": z.array(z.object({
        "id": z.string(),
        "name": z.string(),
        "brand": z.string(),
        "brandType": z.string(),
        "price": z.string(),
        "verdict": z.string(),
        "rating": z.number(),
        "reviewCount": z.number(),
        "description": z.string(),
        "pros": z.string(),
        "href": z.string(),
        "image": z.string()
      }))
    }),
    "shoes": z.object({
      "sectionTitle": z.string(),
      "sectionSubtitle": z.string(),
      "buyingGuide": z.object({
        "title": z.string(),
        "description": z.string(),
        "href": z.string(),
        "cta": z.string()
      }),
      "seasonalCallout": z.object({
        "label": z.string(),
        "headline": z.string(),
        "body": z.string(),
        "href": z.string()
      }),
      "budgetTiers": z.array(z.object({
        "id": z.string(),
        "label": z.string(),
        "description": z.string(),
        "href": z.string()
      })),
      "products": z.array(z.object({
        "id": z.string(),
        "name": z.string(),
        "brand": z.string(),
        "brandType": z.string(),
        "price": z.string(),
        "verdict": z.string(),
        "rating": z.number(),
        "reviewCount": z.number(),
        "description": z.string(),
        "pros": z.string(),
        "href": z.string(),
        "image": z.string()
      }))
    }),
    "dresses": z.object({
      "sectionTitle": z.string(),
      "sectionSubtitle": z.string(),
      "buyingGuide": z.object({
        "title": z.string(),
        "description": z.string(),
        "href": z.string(),
        "cta": z.string()
      }),
      "seasonalCallout": z.object({
        "label": z.string(),
        "headline": z.string(),
        "body": z.string(),
        "href": z.string()
      }),
      "budgetTiers": z.array(z.object({
        "id": z.string(),
        "label": z.string(),
        "description": z.string(),
        "href": z.string()
      })),
      "products": z.array(z.object({
        "id": z.string(),
        "name": z.string(),
        "brand": z.string(),
        "brandType": z.string(),
        "price": z.string(),
        "verdict": z.string(),
        "rating": z.number(),
        "reviewCount": z.number(),
        "description": z.string(),
        "pros": z.string(),
        "href": z.string(),
        "image": z.string()
      }))
    }),
    "jewelry": z.object({
      "sectionTitle": z.string(),
      "sectionSubtitle": z.string(),
      "buyingGuide": z.object({
        "title": z.string(),
        "description": z.string(),
        "href": z.string(),
        "cta": z.string()
      }),
      "seasonalCallout": z.object({
        "label": z.string(),
        "headline": z.string(),
        "body": z.string(),
        "href": z.string()
      }),
      "budgetTiers": z.array(z.object({
        "id": z.string(),
        "label": z.string(),
        "description": z.string(),
        "href": z.string()
      })),
      "products": z.array(z.object({
        "id": z.string(),
        "name": z.string(),
        "brand": z.string(),
        "brandType": z.string(),
        "price": z.string(),
        "verdict": z.string(),
        "rating": z.number(),
        "reviewCount": z.number(),
        "description": z.string(),
        "pros": z.string(),
        "href": z.string(),
        "image": z.string()
      }))
    }),
    "watches": z.object({
      "sectionTitle": z.string(),
      "sectionSubtitle": z.string(),
      "buyingGuide": z.object({
        "title": z.string(),
        "description": z.string(),
        "href": z.string(),
        "cta": z.string()
      }),
      "seasonalCallout": z.object({
        "label": z.string(),
        "headline": z.string(),
        "body": z.string(),
        "href": z.string()
      }),
      "budgetTiers": z.array(z.object({
        "id": z.string(),
        "label": z.string(),
        "description": z.string(),
        "href": z.string()
      })),
      "products": z.array(z.object({
        "id": z.string(),
        "name": z.string(),
        "brand": z.string(),
        "brandType": z.string(),
        "price": z.string(),
        "verdict": z.string(),
        "rating": z.number(),
        "reviewCount": z.number(),
        "description": z.string(),
        "pros": z.string(),
        "href": z.string(),
        "image": z.string()
      }))
    }),
    "accessories": z.object({
      "sectionTitle": z.string(),
      "sectionSubtitle": z.string(),
      "buyingGuide": z.object({
        "title": z.string(),
        "description": z.string(),
        "href": z.string(),
        "cta": z.string()
      }),
      "seasonalCallout": z.object({
        "label": z.string(),
        "headline": z.string(),
        "body": z.string(),
        "href": z.string()
      }),
      "budgetTiers": z.array(z.object({
        "id": z.string(),
        "label": z.string(),
        "description": z.string(),
        "href": z.string()
      })),
      "products": z.array(z.object({
        "id": z.string(),
        "name": z.string(),
        "brand": z.string(),
        "brandType": z.string(),
        "price": z.string(),
        "verdict": z.string(),
        "rating": z.number(),
        "reviewCount": z.number(),
        "description": z.string(),
        "pros": z.string(),
        "href": z.string(),
        "image": z.string()
      }))
    })
  }),
  pages: {
    home: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "headlineAccent": z.string(),
        "subhead": z.string(),
        "ctaLabel": z.string(),
        "ctaHref": z.string(),
        "secondaryCtaLabel": z.string(),
        "secondaryCtaHref": z.string(),
        "badges": z.array(z.object({
          "id": z.string(),
          "text": z.string()
        }))
      }),
      "featuredDeals": z.object({
        "sectionTitle": z.string(),
        "sectionSubtitle": z.string(),
        "deals": z.array(z.object({
          "id": z.string(),
          "badge": z.string(),
          "badgeColor": z.string(),
          "name": z.string(),
          "description": z.string(),
          "price": z.string().optional(),
          "rating": z.number().optional(),
          "reviewCount": z.number().optional(),
          "href": z.string(),
          "image": z.string()
        }))
      }),
      "playstation": z.object({
        "sectionTitle": z.string(),
        "sectionSubtitle": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "name": z.string(),
          "tagline": z.string(),
          "href": z.string(),
          "image": z.string()
        }))
      }),
      "xbox": z.object({
        "sectionTitle": z.string(),
        "sectionSubtitle": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "name": z.string(),
          "tagline": z.string(),
          "href": z.string(),
          "image": z.string()
        }))
      }),
      "popularGames": z.object({
        "sectionTitle": z.string(),
        "sectionSubtitle": z.string(),
        "games": z.array(z.object({
          "id": z.string(),
          "genre": z.string(),
          "platform": z.string(),
          "title": z.string(),
          "productCount": z.number(),
          "href": z.string(),
          "image": z.string()
        }))
      }),
      "accessories": z.object({
        "sectionTitle": z.string(),
        "sectionSubtitle": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "name": z.string(),
          "href": z.string(),
          "image": z.string()
        }))
      }),
      "earnSection": z.object({
        "headline": z.string(),
        "subtext": z.string(),
        "ctaLabel": z.string(),
        "ctaHref": z.string(),
        "programs": z.array(z.object({
          "id": z.string(),
          "name": z.string(),
          "description": z.string(),
          "badge": z.string(),
          "href": z.string(),
          "image": z.string()
        }))
      }),
      "trust": z.object({
        "sectionTitle": z.string(),
        "pillars": z.array(z.object({
          "id": z.string(),
          "numeral": z.string(),
          "title": z.string(),
          "description": z.string()
        }))
      }),
      "newsletter": z.object({
        "headline": z.string(),
        "subtext": z.string(),
        "placeholder": z.string(),
        "buttonText": z.string()
      })
    }),
    ps5_digital_edition: z.object({
      "hero": z.object({
        "badge": z.string(),
        "headline": z.string(),
        "headlineAccent": z.string(),
        "description": z.string(),
        "priceNote": z.string(),
        "amazonHref": z.string(),
        "ebayHref": z.string()
      }),
      "disclosure": z.string(),
      "whoIsItFor": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "goodFor": z.object({
          "heading": z.string(),
          "items": z.array(z.object({
            "id": z.string(),
            "text": z.string()
          }))
        }),
        "notFor": z.object({
          "heading": z.string(),
          "items": z.array(z.object({
            "id": z.string(),
            "text": z.string()
          }))
        })
      }),
      "featuresSection": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "iconKey": z.string(),
          "label": z.string(),
          "detail": z.string()
        }))
      }),
      "specsSection": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "label": z.string(),
          "value": z.string()
        }))
      }),
      "comparisonSection": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "subtext": z.string(),
        "rows": z.array(z.object({
          "id": z.string(),
          "feature": z.string(),
          "digital": z.boolean(),
          "disc": z.boolean()
        }))
      }),
      "dealsSection": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "subtext": z.string(),
        "amazon": z.object({
          "name": z.string(),
          "tagline": z.string(),
          "points": z.array(z.object({
            "id": z.string(),
            "text": z.string()
          }))
        }),
        "ebay": z.object({
          "name": z.string(),
          "tagline": z.string(),
          "points": z.array(z.object({
            "id": z.string(),
            "text": z.string()
          }))
        })
      }),
      "gamesSection": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "subtext": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "name": z.string(),
          "genre": z.string(),
          "note": z.string()
        }))
      }),
      "accessoriesSection": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "name": z.string(),
          "description": z.string(),
          "href": z.string()
        }))
      }),
      "bottomCta": z.object({
        "headline": z.string(),
        "subtext": z.string()
      })
    }),
    ps_games: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "headlineAccent": z.string(),
        "subhead": z.string(),
        "amazonHref": z.string(),
        "ebayHref": z.string()
      }),
      "sections": z.array(z.object({
        "id": z.string(),
        "title": z.string(),
        "description": z.string(),
        "amazonHref": z.string(),
        "ebayHref": z.string(),
        "amazonBullets": z.array(z.string()),
        "ebayBullets": z.array(z.string())
      })),
      "futureNote": z.string()
    }),
    contact: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "title": z.string(),
        "titleHighlight": z.string(),
        "subtitle": z.string()
      }),
      "infoCards": z.array(z.object({
        "id": z.string(),
        "title": z.string(),
        "body": z.string(),
        "color": z.string()
      })),
      "form": z.object({
        "title": z.string(),
        "namePlaceholder": z.string(),
        "emailPlaceholder": z.string(),
        "messagePlaceholder": z.string(),
        "submitLabel": z.string(),
        "sendingLabel": z.string(),
        "successTitle": z.string(),
        "successBody": z.string(),
        "successReset": z.string(),
        "responseTime": z.string()
      })
    }),
    home_signup: z.object({
      "eyebrow": z.string(),
      "title": z.string(),
      "subtitle": z.string(),
      "placeholder": z.string(),
      "submitLabel": z.string(),
      "sendingLabel": z.string(),
      "successTitle": z.string(),
      "successBody": z.string(),
      "disclaimer": z.string(),
      "perks": z.array(z.object({
        "id": z.string(),
        "text": z.string()
      }))
    })
  },
  data: {
    categories: z.array(z.object({
      "id": z.string(),
      "slug": z.string(),
      "name": z.string(),
      "platform": z.string(),
      "tagline": z.string(),
      "description": z.string(),
      "image": z.string(),
      "amazonHref": z.string(),
      "ebayHref": z.string(),
      "amazonBullets": z.array(z.string()),
      "ebayBullets": z.array(z.string())
    }))
  }
};
export type Schemas = typeof schemas;