export interface EngineeringPrinciple {
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

export interface AboutBlock {
  readonly id: string;
  readonly label: string;
  readonly text: string;
}

export interface AboutProfileCard {
  readonly name: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly status: string;
  readonly role: string;
  readonly contractTag: string;
  readonly residencyTag: string;
  readonly localTimeLabel: string;
  readonly locationShort: string;
  readonly cvUrl: string;
  readonly cvCta: string;
}
