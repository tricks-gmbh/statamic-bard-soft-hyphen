<?php

namespace Tricks\BardSoftHyphen\Tests;

use PHPUnit\Framework\Attributes\Test;
use Statamic\Fields\Field;
use Statamic\Fieldtypes\Bard;

class BardOutputTest extends TestCase
{
    private const SHY = "\u{00AD}";

    #[Test]
    public function soft_hyphens_survive_saving_and_rendering(): void
    {
        $bard = (new Bard)->setField(new Field('content', ['type' => 'bard', 'buttons' => ['softhyphen']]));

        $value = [[
            'type' => 'paragraph',
            'content' => [['type' => 'text', 'text' => 'Donau'.self::SHY.'dampf'.self::SHY.'schiff']],
        ]];

        $html = $bard->augment($bard->process($value));

        $this->assertSame('<p>Donau'.self::SHY.'dampf'.self::SHY.'schiff</p>', $html);
    }
}
