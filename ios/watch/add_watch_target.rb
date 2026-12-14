#!/usr/bin/env ruby
# Ajoute la cible watchOS « MeWatch » au projet iOS, et l'embarque dans l'app iPhone.
# Exécuté en CI après `cap sync ios` (la gem xcodeproj vient avec CocoaPods).
# Idempotent : ne fait rien si la cible existe déjà.
require 'xcodeproj'

ROOT = File.expand_path('../..', __dir__)        # .../Me
PROJ = File.join(ROOT, 'ios/App/App.xcodeproj')
project = Xcodeproj::Project.open(PROJ)

if project.targets.any? { |t| t.name == 'MeWatch' }
  puts 'MeWatch déjà présent — rien à faire.'
  exit 0
end

app = project.targets.find { |t| t.name == 'App' } or abort('cible App introuvable')

watch = project.new_target(:application, 'MeWatch', :watchos, '9.0', nil, :swift)

# Fichiers (chemins relatifs à ios/App)
group = project.main_group.find_subpath('MeWatch', true)
group.set_source_tree('SOURCE_ROOT')
group.set_path('MeWatch')
src  = group.new_reference('MeWatchApp.swift')   # relatif au groupe (ios/App/MeWatch)
group.new_reference('Info.plist')
watch.add_file_references([src])

watch.build_configurations.each do |c|
  c.build_settings.merge!(
    'PRODUCT_BUNDLE_IDENTIFIER'        => 'com.theo.me.watchkitapp',
    'PRODUCT_NAME'                     => 'MeWatch',
    'INFOPLIST_FILE'                   => 'MeWatch/Info.plist',
    'WATCHOS_DEPLOYMENT_TARGET'        => '9.0',
    'SDKROOT'                          => 'watchos',
    'TARGETED_DEVICE_FAMILY'           => '4',
    'SWIFT_VERSION'                    => '5.0',
    'GENERATE_INFOPLIST_FILE'          => 'NO',
    'SKIP_INSTALL'                     => 'NO',
    'CODE_SIGNING_ALLOWED'             => 'NO',
    'CODE_SIGNING_REQUIRED'            => 'NO',
    'CODE_SIGN_IDENTITY'               => '',
    'CURRENT_PROJECT_VERSION'          => '1',
    'MARKETING_VERSION'                => '1.0',
    'ASSETCATALOG_COMPILER_APPICON_NAME' => '',
    'LD_RUNPATH_SEARCH_PATHS'          => '$(inherited) @executable_path/Frameworks'
  )
end

# L'app iPhone dépend de la montre et l'embarque dans App.app/Watch/
app.add_dependency(watch)
embed = app.new_copy_files_build_phase('Embed Watch Content')
embed.dst_subfolder_spec = '16'                       # 16 = Products Directory (recette Xcode)
embed.dst_path = '$(CONTENTS_FOLDER_PATH)/Watch'
bf = embed.add_file_reference(watch.product_reference)
bf.settings = { 'ATTRIBUTES' => ['RemoveHeadersOnCopy'] }

project.save
puts "MeWatch ajoutée et embarquée. Cibles : #{project.targets.map(&:name).join(', ')}"
