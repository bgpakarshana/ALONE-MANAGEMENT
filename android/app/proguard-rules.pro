# Preserve source/line info for Play Console crash stack traces
-keepattributes SourceFile,LineNumberTable
-renamesourcefileattribute SourceFile

# Keep app entry activity and Capacitor JS interface methods
-keep class com.alone.management.pro.** { *; }
-keep class com.capacitorjs.** { *; }
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
-keepattributes *Annotation*
