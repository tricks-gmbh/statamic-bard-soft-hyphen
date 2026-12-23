<?php

namespace Tricks\BardSoftHyphen\Tests;

use Illuminate\Http\Request;
use PHPUnit\Framework\Attributes\Test;
use Statamic\Statamic;

class ServiceProviderTest extends TestCase
{
    #[Test]
    public function it_registers_the_control_panel_assets(): void
    {
        $vites = Statamic::availableVites(Request::create('/cp'));

        $this->assertArrayHasKey('bard-soft-hyphen', $vites);
        $this->assertSame(['resources/js/addon.js'], (array) $vites['bard-soft-hyphen']['input']);
        $this->assertSame('vendor/bard-soft-hyphen/build', $vites['bard-soft-hyphen']['buildDirectory']);
    }

    #[Test]
    public function the_built_assets_are_shipped_with_the_package(): void
    {
        $build = __DIR__.'/../public/build';
        $manifest = json_decode(file_get_contents("{$build}/manifest.json"), true);

        $entry = $manifest['resources/js/addon.js'] ?? null;

        $this->assertNotNull($entry, 'The Vite manifest has no entry for resources/js/addon.js. Run `npm run build`.');
        $this->assertFileExists("{$build}/{$entry['file']}");

        foreach ($entry['css'] ?? [] as $css) {
            $this->assertFileExists("{$build}/{$css}");
        }
    }

    #[Test]
    public function it_provides_english_and_german_translations(): void
    {
        $this->assertSame('Insert soft hyphen', __('bard-soft-hyphen::messages.insert_soft_hyphen', [], 'en'));
        $this->assertSame('Weichen Trennstrich einfügen', __('bard-soft-hyphen::messages.insert_soft_hyphen', [], 'de'));
    }
}
