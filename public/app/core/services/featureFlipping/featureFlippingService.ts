import { getBackendSrv } from '@grafana/runtime';

export interface FeatureFlag {
  id: string;
  feature: string;
  parent: string | null;
  enabled: boolean;
}

export interface FeaturesResponse {
  data: FeatureFlag[];
  total: number;
}

const PLUGIN_ID = 'feature-flipping-app';

export class FeatureFlippingService {
  private backendUrl: string | null = null;
  private features: Map<string, FeatureFlag> = new Map();
  private initialized = false;

  /**
   * Fetches the plugin settings to get the configured backend URL
   */
  private async getPluginBackendUrl(): Promise<string | null> {
    try {
      const response = await getBackendSrv().get(`/api/plugins/${PLUGIN_ID}/settings`);
      return response?.jsonData?.backendUrl || null;
    } catch (error) {
      console.error('Failed to fetch feature flipping plugin settings:', error);
      return null;
    }
  }

  /**
   * Fetches features from the configured backend
   */
  private async fetchFeaturesFromBackend(backendUrl: string): Promise<FeatureFlag[]> {
    try {
      const response: FeaturesResponse = await getBackendSrv().get(`${backendUrl}/features`);
      return response.data || [];
    } catch (error) {
      console.error('Failed to fetch features from backend:', error);
      return [];
    }
  }

  /**
   * Initializes the service by fetching plugin settings and features
   */
  async initialize(): Promise<void> {
    if (this.initialized) {
      return;
    }

    try {
      // Get the backend URL from plugin settings
      this.backendUrl = await this.getPluginBackendUrl();

      if (!this.backendUrl) {
        console.warn('Feature flipping plugin backend URL not configured');
        this.initialized = true;
        return;
      }

      // Fetch features from the backend
      const features = await this.fetchFeaturesFromBackend(this.backendUrl);

      // Store features in the map for quick lookup
      this.features.clear();
      features.forEach((feature) => {
        this.features.set(feature.id, feature);
      });

      this.initialized = true;
      console.log(`Feature flipping initialized with ${features.length} features`);
    } catch (error) {
      console.error('Failed to initialize feature flipping service:', error);
      this.initialized = true; // Mark as initialized to avoid retry loops
    }
  }

  /**
   * Checks if a feature is enabled
   */
  isEnabled(featureId: string): boolean {
    const feature = this.features.get(featureId);
    return feature?.enabled ?? false;
  }

  /**
   * Gets a specific feature by ID
   */
  getFeature(featureId: string): FeatureFlag | undefined {
    return this.features.get(featureId);
  }

  /**
   * Gets all features
   */
  getAllFeatures(): FeatureFlag[] {
    return Array.from(this.features.values());
  }

  /**
   * Gets features grouped by parent category
   */
  getFeaturesByParent(): Map<string | null, FeatureFlag[]> {
    const grouped = new Map<string | null, FeatureFlag[]>();

    this.features.forEach((feature) => {
      const parent = feature.parent;
      if (!grouped.has(parent)) {
        grouped.set(parent, []);
      }
      grouped.get(parent)!.push(feature);
    });

    return grouped;
  }

  /**
   * Refreshes features from the backend
   */
  async refresh(): Promise<void> {
    if (!this.backendUrl) {
      console.warn('Cannot refresh features: backend URL not configured');
      return;
    }

    try {
      const features = await this.fetchFeaturesFromBackend(this.backendUrl);
      this.features.clear();
      features.forEach((feature) => {
        this.features.set(feature.id, feature);
      });
    } catch (error) {
      console.error('Failed to refresh features:', error);
    }
  }

  /**
   * Checks if the service is initialized
   */
  isInitialized(): boolean {
    return this.initialized;
  }
}

// Export singleton instance
export const featureFlippingService = new FeatureFlippingService();
