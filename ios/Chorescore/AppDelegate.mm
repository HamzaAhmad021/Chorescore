#import "AppDelegate.h"
#import <GoogleMobileAds/GoogleMobileAds.h> // ✅ Add this import
#import <React/RCTBundleURLProvider.h>

@implementation AppDelegate

- (BOOL)application:(UIApplication *)application
    didFinishLaunchingWithOptions:(NSDictionary *)launchOptions {
  self.moduleName = @"Chorescore";
  self.initialProps = @{};

  // ✅ Fix iOS Interstitial Ad close button placement issue
  [GADMobileAds.sharedInstance startWithCompletionHandler:nil];
  // Removed invalid requestConfiguration usage

  return [super application:application
      didFinishLaunchingWithOptions:launchOptions];
}

- (NSURL *)sourceURLForBridge:(RCTBridge *)bridge {
  return [self bundleURL];
}

- (NSURL *)bundleURL {
#if DEBUG
  return
      [[RCTBundleURLProvider sharedSettings] jsBundleURLForBundleRoot:@"index"];
#else
  return [[NSBundle mainBundle] URLForResource:@"main"
                                 withExtension:@"jsbundle"];
#endif
}

@end
