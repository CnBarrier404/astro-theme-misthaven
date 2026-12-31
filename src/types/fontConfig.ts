export interface FontDefinition {
  readonly family: string;
  readonly local?: string;
  readonly src?: string;
}

export interface FontConfig {
  readonly display: "auto" | "block" | "swap" | "fallback" | "optional";
  readonly font: readonly FontDefinition[];
  readonly codeFont: readonly FontDefinition[];
  readonly ogFont: {
    readonly family: string;
    readonly regular: string;
    readonly bold: string;
  };
  readonly stylesheetUrl?: string;
  readonly preconnect?: readonly {
    readonly href: string;
    readonly crossOrigin?: boolean;
  }[];
}
