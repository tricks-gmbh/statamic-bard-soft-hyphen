<?php

namespace Tricks\BardSoftHyphen\Tests;

use Statamic\Testing\AddonTestCase;
use Tricks\BardSoftHyphen\ServiceProvider;

abstract class TestCase extends AddonTestCase
{
    protected string $addonServiceProvider = ServiceProvider::class;
}
