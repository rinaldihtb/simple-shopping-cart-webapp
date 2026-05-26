# Source Architecture

This app uses a small clean-architecture layout while staying runnable as browser ES modules.

## Layers

- `domain/`: pure business rules with no Vue or browser dependencies.
- `application/`: Composition API hooks that coordinate state and domain rules.
- `infrastructure/`: data sources and external integrations. The current product repository is a simulated API.
- `presentation/`: Vue UI components and page composition.
- `shared/`: framework exports and cross-layer utilities.
- `styles/`: CSS entry point plus separated base, layout, component, and responsive styles.

## Dependency Direction

Presentation imports application hooks. Application imports domain rules and infrastructure repositories. Domain imports nothing from the outer layers.
